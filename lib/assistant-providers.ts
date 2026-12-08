// Cada fornecedor devolve o texto da resposta aos bocados e, no fim, um motivo de paragem
// comum: "ok", "blocked" (o modelo recusou ou o filtro de segurança cortou) ou "truncated".
import Anthropic from "@anthropic-ai/sdk";
import { ApiError, FinishReason, GoogleGenAI } from "@google/genai";
import { LIMITS, MODELS, systemPrompt, type Provider } from "./assistant";

export type Turn = { role: "user" | "assistant"; content: string };
export type Stop = "ok" | "blocked" | "truncated";
export type Chunk = { text: string } | { stop: Stop };

let anthropic: Anthropic | null = null;
let gemini: GoogleGenAI | null = null;

async function* claude(turns: Turn[], signal: AbortSignal): AsyncGenerator<Chunk> {
  anthropic ??= new Anthropic();
  const stream = anthropic.beta.messages.stream(
    {
      model: MODELS.claude,
      max_tokens: LIMITS.maxTokens,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "low" },
      system: [{ type: "text", text: systemPrompt(), cache_control: { type: "ephemeral", ttl: "1h" } }],
      messages: turns,
    },
    { signal },
  );
  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") yield { text: event.delta.text };
  }
  const final = await stream.finalMessage();
  yield { stop: final.stop_reason === "refusal" ? "blocked" : final.stop_reason === "max_tokens" ? "truncated" : "ok" };
}

const BLOCKED = new Set<string>([FinishReason.SAFETY, FinishReason.RECITATION, FinishReason.BLOCKLIST, FinishReason.PROHIBITED_CONTENT, FinishReason.SPII]);

// Modelos a tentar por ordem: o configurado e, se esse estiver sobrecarregado, lento,
// sem quota ou não existir na conta, os de reserva. Cada modelo tem quota própria.
// (Os 2.5 já não estão disponíveis para contas novas: dão 404.)
function geminiModels(): string[] {
  return [...new Set([MODELS.gemini, "gemini-3.5-flash-lite", "gemini-3.5-flash"])].slice(0, 3);
}

const SKIP_TO_NEXT = new Set([400, 403, 404, 429, 500, 503]);

async function* googleGemini(turns: Turn[], signal: AbortSignal): AsyncGenerator<Chunk> {
  // Sem as novas tentativas automáticas do SDK (até 5, com esperas de 60 s), que
  // esgotavam o tempo da função; cada pedido tem no máximo 18 s (3 modelos cabem nos 60 s da função).
  gemini ??= new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY, httpOptions: { timeout: 18_000, retryOptions: { attempts: 1 } } });
  const contents = turns.map((t) => ({ role: t.role === "assistant" ? "model" : "user", parts: [{ text: t.content }] }));
  const models = geminiModels();
  for (let i = 0; i < models.length; i++) {
    const model = models[i];
    let started = false;
    try {
      const stream = await gemini.models.generateContentStream({
        model,
        contents,
        config: {
          systemInstruction: systemPrompt(),
          // Nos modelos com raciocínio, este limite inclui os tokens de raciocínio.
          maxOutputTokens: LIMITS.maxTokensGemini,
          abortSignal: signal,
        },
      });
      let reason: string | undefined;
      let blockedPrompt = false;
      for await (const chunk of stream) {
        if (chunk.promptFeedback?.blockReason) blockedPrompt = true;
        const text = chunk.text;
        if (text) {
          started = true;
          yield { text };
        }
        reason = chunk.candidates?.[0]?.finishReason ?? reason;
      }
      yield { stop: blockedPrompt || (reason && BLOCKED.has(reason)) ? "blocked" : reason === FinishReason.MAX_TOKENS ? "truncated" : "ok" };
      return;
    } catch (error) {
      const last = i === models.length - 1;
      // Passa ao modelo seguinte se este estiver sobrecarregado, sem quota, inexistente
      // ou demasiado lento (tempo esgotado ou falha de rede, que não trazem código HTTP).
      const status = error instanceof ApiError ? error.status : 0;
      if (started || last || signal.aborted || (status && !SKIP_TO_NEXT.has(status))) throw error;
      console.warn(`[pergunte] gemini ${model} falhou (${status || (error instanceof Error ? error.name : "erro")}), a tentar ${models[i + 1]}`);
    }
  }
}

export function answer(provider: Provider, turns: Turn[], signal: AbortSignal): AsyncGenerator<Chunk> {
  return provider === "claude" ? claude(turns, signal) : googleGemini(turns, signal);
}

// A Google ou a Anthropic estão sobrecarregadas ou sem quota: vale a pena tentar daqui a pouco.
export function isBusy(error: unknown): boolean {
  const status = error instanceof Anthropic.APIError || error instanceof ApiError ? error.status : 0;
  return status === 429 || status === 503 || status === 529;
}

export function logError(provider: Provider, error: unknown) {
  if (error instanceof Anthropic.APIError || error instanceof ApiError) {
    console.error(`[pergunte] ${provider} erro ${error.status}`, error.message);
  } else {
    console.error(`[pergunte] ${provider}`, error);
  }
}
