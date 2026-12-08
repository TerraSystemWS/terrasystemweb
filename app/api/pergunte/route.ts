// POST /api/pergunte — { question, history?, locale? } → texto em streaming (markdown simples).
import { ASSISTANT_ENABLED, ASSISTANT_PROVIDER, LIMITS, localAnswer } from "@/lib/assistant";
import { answer, isBusy, logError, type Turn } from "@/lib/assistant-providers";
import type { Locale } from "@/lib/i18n";

// Uma resposta nunca deve demorar mais do que isto; evita o FUNCTION_INVOCATION_TIMEOUT.
export const maxDuration = 60;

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

function text(body: string, status = 200) {
  return new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}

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
    return text(pt ? "Fez muitas perguntas seguidas. Espere uns minutos ou escreva para terra.systemltd@gmail.com." : "Too many questions in a row. Wait a few minutes or write to terra.systemltd@gmail.com.", 429);
  }

  if (!ASSISTANT_ENABLED) return text(localAnswer(question, locale));

  // Só as últimas voltas, alternadas e com tamanho limitado.
  const history: Turn[] = (Array.isArray(body.history) ? body.history : [])
    .filter((t): t is Turn => !!t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string")
    .slice(-LIMITS.turns)
    .map((t) => ({ role: t.role, content: t.content.slice(0, LIMITS.turnChars) }));
  while (history.length && history[0].role !== "user") history.shift();
  const turns: Turn[] = [...history, { role: "user", content: question }];

  const abort = new AbortController();
  const encoder = new TextEncoder();
  const out = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const chunk of answer(ASSISTANT_PROVIDER, turns, abort.signal)) {
          if ("text" in chunk) controller.enqueue(encoder.encode(chunk.text));
          else if (chunk.stop === "blocked") {
            controller.enqueue(encoder.encode(pt ? "\n\nNão posso responder a isto. Para outras questões escreva para terra.systemltd@gmail.com." : "\n\nI can't answer that. For anything else write to terra.systemltd@gmail.com."));
          } else if (chunk.stop === "truncated") controller.enqueue(encoder.encode("…"));
        }
      } catch (error) {
        if (!abort.signal.aborted) {
          logError(ASSISTANT_PROVIDER, error);
          const busy = isBusy(error);
          controller.enqueue(encoder.encode(
            busy
              ? (pt ? "\n\nO assistente está muito procurado neste momento. Tente de novo daqui a um minuto ou escreva para terra.systemltd@gmail.com." : "\n\nThe assistant is very busy right now. Try again in a minute or write to terra.systemltd@gmail.com.")
              : (pt ? "\n\nO assistente não está disponível agora. Tente mais tarde ou escreva para terra.systemltd@gmail.com." : "\n\nThe assistant is unavailable right now. Try later or write to terra.systemltd@gmail.com."),
          ));
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      abort.abort();
    },
  });
  return new Response(out, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
