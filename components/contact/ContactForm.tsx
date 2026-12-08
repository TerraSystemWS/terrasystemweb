"use client";

import Link from "next/link";
import { useActionState } from "react";
import { routes, type Locale } from "@/lib/i18n";
import { sendContact, type ContactState } from "./actions";

const t = {
  pt: {
    received: "Recebido.", name: "Nome", email: "Correio eletrónico", org: "Instituição ou empresa", optional: "(opcional)",
    topic: "Assunto", topics: [["novo", "Novo projeto"], ["manutencao", "Manutenção de um sistema existente"], ["ia", "Inteligência artificial"], ["correio", "Correio com domínio próprio"], ["outro", "Outro"]],
    need: "O que precisa", placeholder: "Ex.: queremos um site novo com área de notícias e documentos, gerido pela nossa equipa.",
    sending: "A enviar…", send: "Enviar mensagem",
    privacy: ["Usamos estes dados só para responder ao seu pedido. Veja a ", "política de privacidade", "."],
  },
  en: {
    received: "Received.", name: "Name", email: "Email", org: "Organisation or company", optional: "(optional)",
    topic: "Subject", topics: [["novo", "New project"], ["manutencao", "Maintenance of an existing system"], ["ia", "Artificial intelligence"], ["correio", "Email on your own domain"], ["outro", "Other"]],
    need: "What you need", placeholder: "E.g. we want a new website with news and documents, managed by our own team.",
    sending: "Sending…", send: "Send message",
    privacy: ["We only use this data to reply to your request. See the ", "privacy policy", "."],
  },
};

export function ContactForm({ locale = "pt" }: { locale?: Locale }) {
  const s = t[locale];
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, null);

  if (state?.ok) {
    return (
      <div role="status" className="rounded-2xl border border-ok/30 bg-ok-bg p-8">
        <p className="font-display text-2xl font-semibold text-ok">{s.received}</p>
        <p className="mt-2 text-ink-soft">{state.message}</p>
      </div>
    );
  }

  const err = state?.errors ?? {};
  return (
    <form action={action} noValidate className="relative grid gap-5 rounded-2xl border border-line bg-white p-6 md:p-8">
      <input type="hidden" name="locale" value={locale} />
      {/* Armadilha para robôs: invisível para pessoas e leitores de ecrã. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={s.name} name="name" error={err.name} autoComplete="name" />
        <Field label={s.email} name="email" type="email" error={err.email} autoComplete="email" />
      </div>
      <Field label={s.org} name="organization" optional={s.optional} autoComplete="organization" />
      <div>
        <label htmlFor="topic" className="text-sm font-medium">{s.topic}</label>
        <select id="topic" name="topic" className="field mt-1.5" defaultValue="novo">
          {s.topics.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">{s.need}</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          aria-invalid={!!err.message}
          aria-describedby={err.message ? "message-err" : undefined}
          className="field mt-1.5 h-auto py-3"
          placeholder={s.placeholder}
        />
        {err.message && <p id="message-err" className="mt-1.5 text-sm text-bad">{err.message}</p>}
      </div>
      {state && !state.ok && !Object.keys(err).length && <p role="alert" className="text-sm text-bad">{state.message}</p>}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
          {pending ? s.sending : s.send}
        </button>
        <p className="max-w-xs text-sm text-ink-mute">
          {s.privacy[0]}<Link href={routes[locale].privacy} className="text-brand hover:underline">{s.privacy[1]}</Link>{s.privacy[2]}
        </p>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", error, optional, autoComplete }: { label: string; name: string; type?: string; error?: string; optional?: string; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label} {optional && <span className="font-normal text-ink-mute">{optional}</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-err` : undefined}
        className="field mt-1.5"
      />
      {error && <p id={`${name}-err`} className="mt-1.5 text-sm text-bad">{error}</p>}
    </div>
  );
}
