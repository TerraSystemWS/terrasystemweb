"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "./actions";

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, null);

  if (state?.ok) {
    return (
      <div role="status" className="rounded-2xl border border-ok/30 bg-ok-bg p-8">
        <p className="font-display text-2xl font-semibold text-ok">Recebido.</p>
        <p className="mt-2 text-ink-soft">{state.message}</p>
      </div>
    );
  }

  const err = state?.errors ?? {};
  return (
    <form action={action} noValidate className="grid gap-5 rounded-2xl border border-line bg-white p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nome" name="name" error={err.name} autoComplete="name" />
        <Field label="Correio eletrónico" name="email" type="email" error={err.email} autoComplete="email" />
      </div>
      <Field label="Instituição ou empresa" name="organization" optional autoComplete="organization" />
      <div>
        <label htmlFor="topic" className="text-sm font-medium">Assunto</label>
        <select id="topic" name="topic" className="field mt-1.5" defaultValue="novo">
          <option value="novo">Novo projeto</option>
          <option value="manutencao">Manutenção de um sistema existente</option>
          <option value="ia">Inteligência artificial</option>
          <option value="outro">Outro</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">O que precisa</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          aria-invalid={!!err.message}
          aria-describedby={err.message ? "message-err" : undefined}
          className="field mt-1.5 h-auto py-3"
          placeholder="Ex.: queremos um site novo com área de notícias e documentos, gerido pela nossa equipa."
        />
        {err.message && <p id="message-err" className="mt-1.5 text-sm text-bad">{err.message}</p>}
      </div>
      {state && !state.ok && !Object.keys(err).length && <p role="alert" className="text-sm text-bad">{state.message}</p>}
      <div>
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
          {pending ? "A enviar…" : "Enviar mensagem"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, name, type = "text", error, optional, autoComplete }: { label: string; name: string; type?: string; error?: string; optional?: boolean; autoComplete?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium">
        {label} {optional && <span className="font-normal text-ink-mute">(opcional)</span>}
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
