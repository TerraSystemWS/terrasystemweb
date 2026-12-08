"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

type Turn = { role: "user" | "assistant"; content: string };

const t = {
  pt: {
    label: "A sua pergunta",
    placeholder: "Ex.: que sistemas de bibliotecas já instalaram?",
    send: "Perguntar",
    sending: "A responder…",
    you: "Você",
    bot: "TerraSystem",
    again: "Nova conversa",
    error: "Não foi possível obter resposta. Tente de novo.",
    suggestions: [
      "Que trabalhos fizeram para instituições públicas?",
      "Quanto custa o correio com o domínio da empresa?",
      "Como funciona a manutenção e o SLA?",
      "Usam inteligência artificial nos projetos?",
    ],
    hint: "Enter para enviar, Shift+Enter para mudar de linha",
  },
  en: {
    label: "Your question",
    placeholder: "E.g. which library systems have you installed?",
    send: "Ask",
    sending: "Answering…",
    you: "You",
    bot: "TerraSystem",
    again: "New conversation",
    error: "Could not get an answer. Please try again.",
    suggestions: [
      "What have you built for public institutions?",
      "How much does email on our own domain cost?",
      "How do maintenance and the SLA work?",
      "Do you use artificial intelligence in projects?",
    ],
    hint: "Enter to send, Shift+Enter for a new line",
  },
};

// Markdown mínimo e seguro: parágrafos, listas, **negrito** e [ligações](/caminho).
// Só aceita ligações internas, mailto: e https:.
function inline(s: string, key: string) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) parts.push(s.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      const ok = href.startsWith("/") || href.startsWith("mailto:") || href.startsWith("https://");
      parts.push(ok ? <a key={`${key}-${i++}`} href={href} className="text-brand underline underline-offset-2">{m[1]}</a> : m[1]);
    } else {
      parts.push(<strong key={`${key}-${i++}`} className="font-semibold text-ink">{m[3]}</strong>);
    }
    last = re.lastIndex;
  }
  if (last < s.length) parts.push(s.slice(last));
  return parts;
}

function Markdown({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <>
      {blocks.map((b, bi) => {
        const lines = b.split("\n");
        if (lines.every((l) => /^\s*([-*]|\d+\.)\s/.test(l))) {
          const ordered = /^\s*\d+\./.test(lines[0]);
          const items = lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*([-*]|\d+\.)\s/, ""), `${bi}-${li}`)}</li>);
          return ordered ? <ol key={bi} className="list-decimal space-y-1 pl-5">{items}</ol> : <ul key={bi} className="list-disc space-y-1 pl-5 marker:text-sky">{items}</ul>;
        }
        return <p key={bi}>{lines.map((l, li) => <Fragment key={li}>{li > 0 && <br />}{inline(l.replace(/^#+\s*/, ""), `${bi}-${li}`)}</Fragment>)}</p>;
      })}
    </>
  );
}

export function Assistant({ locale }: { locale: Locale }) {
  const s = t[locale];
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (turns.length) end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [turns]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setError("");
    setBusy(true);
    setInput("");
    const history = turns.filter((x) => x.content);
    setTurns([...history, { role: "user", content: q }, { role: "assistant", content: "" }]);
    try {
      const res = await fetch("/api/pergunte", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, history, locale }),
      });
      if (!res.body) throw new Error("sem corpo");
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += dec.decode(value, { stream: true });
        const now = acc;
        setTurns((prev) => [...prev.slice(0, -1), { role: "assistant", content: now }]);
      }
      if (!acc.trim()) throw new Error("vazio");
    } catch {
      setError(s.error);
      setTurns((prev) => prev.filter((x, i) => !(i === prev.length - 1 && x.role === "assistant" && !x.content)));
      setInput(q);
    } finally {
      setBusy(false);
      field.current?.focus();
    }
  }

  return (
    <div className="rounded-[1.25rem] border border-line bg-white">
      <div aria-live="polite" className="min-h-[14rem] space-y-6 p-5 md:p-8">
        {turns.length === 0 ? (
          <ul className="flex flex-wrap gap-2">
            {s.suggestions.map((q) => (
              <li key={q}>
                <button type="button" onClick={() => ask(q)} className="rounded-full bg-paper px-3.5 py-2 text-left text-sm text-ink-soft ring-1 ring-line hover:text-ink hover:ring-sky">
                  {q}
                </button>
              </li>
            ))}
          </ul>
        ) : (
          turns.map((x, i) => (
            <div key={i} className={x.role === "user" ? "flex justify-end" : ""}>
              {x.role === "user" ? (
                <p className="max-w-[85%] rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-white">
                  <span className="sr-only">{s.you}: </span>{x.content}
                </p>
              ) : (
                <div className="flex gap-3">
                  <span aria-hidden className="logo-mark mt-1 size-6 shrink-0 text-brand" />
                  <div className="min-w-0 space-y-3 leading-relaxed text-ink-soft">
                    <span className="sr-only">{s.bot}: </span>
                    {x.content ? <Markdown text={x.content} /> : <p className="animate-pulse text-ink-mute">{s.sending}</p>}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
        <div ref={end} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
        className="border-t border-line p-4 md:p-5"
      >
        <label htmlFor="pergunta" className="sr-only">{s.label}</label>
        <div className="flex items-end gap-3">
          <textarea
            ref={field}
            id="pergunta"
            rows={2}
            maxLength={600}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(input);
              }
            }}
            placeholder={s.placeholder}
            aria-describedby="pergunta-dica"
            className="field h-auto min-h-[3rem] flex-1 resize-none py-2.5"
          />
          <button type="submit" disabled={busy || !input.trim()} className="btn btn-primary disabled:opacity-50">
            {busy ? s.sending : s.send}
          </button>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-mute">
          <span id="pergunta-dica">{s.hint}</span>
          {turns.length > 0 && !busy && (
            <button type="button" onClick={() => { setTurns([]); setError(""); }} className="hover:text-ink">{s.again}</button>
          )}
        </div>
        {error && <p role="alert" className="mt-2 text-sm text-bad">{error}</p>}
      </form>
    </div>
  );
}
