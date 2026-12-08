"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Assistant } from "./Assistant";
import { routes, type Locale } from "@/lib/i18n";

const t = {
  pt: {
    open: "Fazer uma pergunta",
    close: "Fechar",
    title: "Pergunte à TerraSystem",
    sub: "Respostas imediatas a partir dos nossos projetos",
    human: "Prefere falar com uma pessoa?",
    write: "Escreva-nos",
  },
  en: {
    open: "Ask a question",
    close: "Close",
    title: "Ask TerraSystem",
    sub: "Instant answers from our project documentation",
    human: "Rather talk to a person?",
    write: "Write to us",
  },
};

// Botão de mensagens no canto inferior direito, em todas as páginas públicas exceto a de
// contacto, que já tem o assistente. A conversa mantém-se ao fechar e ao mudar de página.
export function ChatWidget({ locale }: { locale: Locale }) {
  const s = t[locale];
  const r = routes[locale];
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    requestAnimationFrame(() => panel.current?.querySelector("textarea")?.focus());
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname === r.contact) return null;

  return (
    <div className="print:hidden">
      <div
        ref={panel}
        id="chat-widget"
        role="dialog"
        aria-label={s.title}
        hidden={!open}
        className="fixed inset-x-3 bottom-24 z-40 flex h-[min(34rem,calc(100dvh-8rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-20px_rgba(13,34,54,0.45)] sm:inset-x-auto sm:right-5 sm:w-[24rem]"
      >
        <header className="flex items-start justify-between gap-3 bg-night px-4 py-3.5 text-white">
          <div className="flex items-center gap-3">
            <span aria-hidden className="logo-mark size-8 shrink-0 text-sky" />
            <div>
              <p className="font-display font-semibold leading-tight">{s.title}</p>
              <p className="text-xs text-sky">{s.sub}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              button.current?.focus();
            }}
            aria-label={s.close}
            className="grid size-8 shrink-0 place-items-center rounded-full text-sky hover:bg-white/10 hover:text-white"
          >
            <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </header>
        {used && <Assistant locale={locale} variant="widget" />}
        <p className="border-t border-line bg-paper px-4 py-2 text-xs text-ink-mute">
          {s.human}{" "}
          <Link href={`${r.contact}#escreva` as never} onClick={() => setOpen(false)} className="text-brand hover:underline">{s.write}</Link>
        </p>
      </div>

      <button
        ref={button}
        type="button"
        onClick={() => {
          setUsed(true);
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        aria-controls="chat-widget"
        aria-label={open ? s.close : s.open}
        className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-brand text-white shadow-[0_12px_30px_-8px_rgba(13,34,54,0.55)] transition-transform hover:scale-105 focus-visible:outline-offset-4"
      >
        {open ? (
          <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg>
        ) : (
          <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" /><path d="M8.5 8.5h7M8.5 11.5h4.5" strokeLinecap="round" /></svg>
        )}
      </button>
    </div>
  );
}
