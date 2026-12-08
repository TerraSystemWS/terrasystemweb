// POST /api/pergunte — { question, history?, locale? } → texto em streaming (markdown simples).
import Anthropic from "@anthropic-ai/sdk";
import { ASSISTANT_ENABLED, ASSISTANT_MODEL, LIMITS, localAnswer, systemPrompt } from "@/lib/assistant";
import type { Locale } from "@/lib/i18n";

// Limite por IP, em memória: chega para travar abusos simples numa instância.
// Em produção com várias instâncias, a proteção principal é o Vercel Firewall.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000, MAX_PER_WINDOW = 12;

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

type Turn = { role: "user" | "assistant"; content: string };

function text(body: string, status = 200) {
  return new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

let client: Anthropic | null = null;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  let body: { question?: unknown; history?: unknown; locale?: unknown };
  try {
    body = await req.json();
  } catch {
    return text("Pedido inválido.", 400);
  }
  const locale: Locale = body.locale === "en" ? "en" : "pt";
  const pt = locale === "pt";
  const question = typeof body.question === "string" ? body.question.trim() : "";
  if (!question) return text(pt ? "Escreva uma pergunta." : "Write a question.", 400);
  if (question.length > LIMITS.question) {
    return text(pt ? `A pergunta é demasiado longa (máximo ${LIMITS.question} caracteres).` : `The question is too long (max ${LIMITS.question} characters).`, 400);
  }
  if (limited(ip)) {
    return text(pt ? "Fez muitas perguntas seguidas. Espere uns minutos ou escreva para comercial@terrasystem.cv." : "Too many questions in a row. Wait a few minutes or write to comercial@terrasystem.cv.", 429);
  }

  if (!ASSISTANT_ENABLED) return text(localAnswer(question, locale));

  // Só as últimas voltas, alternadas e com tamanho limitado.
  const history: Turn[] = (Array.isArray(body.history) ? body.history : [])
    .filter((t): t is Turn => !!t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string")
    .slice(-LIMITS.turns)
    .map((t) => ({ role: t.role, content: t.content.slice(0, LIMITS.turnChars) }));
  while (history.length && history[0].role !== "user") history.shift();
  const messages: Anthropic.Beta.BetaMessageParam[] = [...history, { role: "user", content: question }];

  client ??= new Anthropic();
  const stream = client.beta.messages.stream({
    model: ASSISTANT_MODEL,
    max_tokens: LIMITS.maxTokens,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low" },
    system: [{ type: "text", text: systemPrompt(), cache_control: { type: "ephemeral", ttl: "1h" } }],
    messages,
  });

  const encoder = new TextEncoder();
  const out = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(encoder.encode(pt ? "\n\nNão posso responder a isto. Para outras questões escreva para comercial@terrasystem.cv." : "\n\nI can't answer that. For anything else write to comercial@terrasystem.cv."));
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("…"));
        }
      } catch (error) {
        if (error instanceof Anthropic.RateLimitError) console.error("[pergunte] limite da API", error.message);
        else if (error instanceof Anthropic.APIError) console.error(`[pergunte] erro ${error.status}`, error.message);
        else console.error("[pergunte]", error);
        controller.enqueue(encoder.encode(pt ? "\n\nO assistente não está disponível agora. Tente mais tarde ou escreva para comercial@terrasystem.cv." : "\n\nThe assistant is unavailable right now. Try later or write to comercial@terrasystem.cv."));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });
  return new Response(out, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
