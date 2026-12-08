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

async function* googleGemini(turns: Turn[], signal: AbortSignal): AsyncGenerator<Chunk> {
  gemini ??= new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const stream = await gemini.models.generateContentStream({
    model: MODELS.gemini,
    // O Gemini chama "model" às respostas do assistente.
    contents: turns.map((t) => ({ role: t.role === "assistant" ? "model" : "user", parts: [{ text: t.content }] })),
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
    if (text) yield { text };
    reason = chunk.candidates?.[0]?.finishReason ?? reason;
  }
  yield { stop: blockedPrompt || (reason && BLOCKED.has(reason)) ? "blocked" : reason === FinishReason.MAX_TOKENS ? "truncated" : "ok" };
}

export function answer(provider: Provider, turns: Turn[], signal: AbortSignal): AsyncGenerator<Chunk> {
  return provider === "claude" ? claude(turns, signal) : googleGemini(turns, signal);
}

export function logError(provider: Provider, error: unknown) {
  if (error instanceof Anthropic.APIError || error instanceof ApiError) {
    console.error(`[pergunte] ${provider} erro ${error.status}`, error.message);
  } else {
    console.error(`[pergunte] ${provider}`, error);
  }
}
