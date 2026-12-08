"use client";

import { useActionState } from "react";
import { ticketPriority } from "@/lib/format";
import type { TicketPriority } from "@/lib/types";
import { createTicket, replyTicket, type TicketFormState } from "./actions";

function Done({ message }: { message: string }) {
  return (
    <div role="status" className="rounded-xl border border-ok/30 bg-ok-bg p-5">
      <p className="font-medium text-ok">Enviado.</p>
      <p className="mt-1 text-sm text-ink-soft">{message}</p>
    </div>
  );
}

export function NewTicketForm({ projects, defaultProject }: { projects: { id: string; name: string; code: string }[]; defaultProject?: string }) {
  const [state, action, pending] = useActionState<TicketFormState, FormData>(createTicket, null);
  if (state?.ok) return <Done message={state.message} />;
  const err = (state && !state.ok && state.errors) || {};
  const v = (state && !state.ok && state.values) || {};
  const priorities = Object.entries(ticketPriority) as [TicketPriority, (typeof ticketPriority)[TicketPriority]][];

  return (
    <form action={action} noValidate className="grid gap-5" key={JSON.stringify(v)}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="projectId" className="text-sm font-medium">Projeto</label>
          <select id="projectId" name="projectId" defaultValue={v.projectId ?? defaultProject ?? ""} aria-invalid={!!err.projectId} className="field mt-1.5">
            <option value="" disabled>Escolha…</option>
            {projects.map((p) => <option key={p.id} value={p.id}>{p.code}, {p.name}</option>)}
          </select>
          {err.projectId && <p className="mt-1.5 text-sm text-bad">{err.projectId}</p>}
        </div>
        <div>
          <label htmlFor="priority" className="text-sm font-medium">Gravidade</label>
          <select id="priority" name="priority" defaultValue={v.priority ?? "MEDIA"} className="field mt-1.5" aria-describedby="priority-help">
            {priorities.map(([k, p]) => <option key={k} value={k}>{p.label}, resposta {p.response}</option>)}
          </select>
          <p id="priority-help" className="mt-1.5 text-sm text-ink-mute">Crítica: o sistema está parado ou há dados em risco.</p>
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="text-sm font-medium">Assunto</label>
        <input id="subject" name="subject" defaultValue={v.subject} aria-invalid={!!err.subject} className="field mt-1.5" placeholder="Ex.: o formulário de inscrição não grava a fotografia" />
        {err.subject && <p className="mt-1.5 text-sm text-bad">{err.subject}</p>}
      </div>
      <div>
        <label htmlFor="text" className="text-sm font-medium">Descrição</label>
        <textarea id="text" name="text" rows={5} defaultValue={v.text} aria-invalid={!!err.text} className="field mt-1.5 h-auto py-3" placeholder="O que aconteceu, em que página, a que horas, e o que esperava ver." />
        {err.text && <p className="mt-1.5 text-sm text-bad">{err.text}</p>}
      </div>
      {state && !state.ok && !Object.keys(err).length && <p role="alert" className="text-sm text-bad">{state.message}</p>}
      <div>
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">{pending ? "A enviar…" : "Enviar pedido"}</button>
      </div>
    </form>
  );
}

export function ReplyForm({ ticketId }: { ticketId: string }) {
  const [state, action, pending] = useActionState<TicketFormState, FormData>(replyTicket, null);
  if (state?.ok) return <Done message={state.message} />;
  const err = (state && !state.ok && state.errors) || {};
  return (
    <form action={action} className="grid gap-3">
      <input type="hidden" name="ticketId" value={ticketId} />
      <label htmlFor="reply" className="text-sm font-medium">Responder</label>
      <textarea id="reply" name="text" rows={4} aria-invalid={!!err.text} className="field h-auto py-3" />
      {state && !state.ok && <p role="alert" className="text-sm text-bad">{state.message}</p>}
      <div>
        <button type="submit" disabled={pending} className="btn btn-primary btn-sm disabled:opacity-60">{pending ? "A enviar…" : "Enviar resposta"}</button>
      </div>
    </form>
  );
}
