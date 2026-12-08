// Peças do portal de clientes, partilhadas com a pré-visualização na página inicial.
import { date, daysUntil, invoiceStatus, projectStatus, ticketStatus, toneClass, type Tone } from "@/lib/format";
import type { InvoiceStatus, Milestone, Project, ProjectStatus, TicketStatus } from "@/lib/types";

export function Pill({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${toneClass[tone]}`}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden />
      {children}
    </span>
  );
}

export const ProjectPill = ({ status }: { status: ProjectStatus }) => (
  <Pill tone={projectStatus[status].tone}>{projectStatus[status].label}</Pill>
);

export const TicketPill = ({ status }: { status: TicketStatus }) => (
  <Pill tone={ticketStatus[status].tone}>{ticketStatus[status].label}</Pill>
);

export const InvoicePill = ({ status }: { status: InvoiceStatus }) => (
  <Pill tone={invoiceStatus[status].tone}>{invoiceStatus[status].label}</Pill>
);

// Barra segmentada: um segmento por marco, para o progresso ler-se em marcos e não
// numa percentagem abstrata.
export function MilestoneBar({ milestones, dark = false }: { milestones: Milestone[]; dark?: boolean }) {
  const done = milestones.filter((m) => m.doneAt).length;
  return (
    <div>
      <div className="flex gap-1" role="img" aria-label={`${done} de ${milestones.length} marcos concluídos`}>
        {milestones.map((m, i) => (
          <span
            key={m.id}
            className={`h-1.5 flex-1 rounded-full ${
              m.doneAt ? "bg-brand" : i === done ? (dark ? "bg-sky/60" : "bg-sky") : dark ? "bg-night-line" : "bg-line"
            }`}
          />
        ))}
      </div>
      <p className={`mt-2 text-sm ${dark ? "text-sky" : "text-ink-mute"}`}>
        {done} de {milestones.length} marcos concluídos
      </p>
    </div>
  );
}

export function nextMilestone(p: Project): Milestone | undefined {
  return p.milestones.find((m) => !m.doneAt);
}

export function DueText({ iso }: { iso: string }) {
  const d = daysUntil(iso);
  if (d < 0) return <span className="text-bad">venceu há {-d} {-d === 1 ? "dia" : "dias"}</span>;
  if (d === 0) return <span className="text-warn">vence hoje</span>;
  if (d <= 7) return <span className="text-warn">vence em {d} {d === 1 ? "dia" : "dias"}</span>;
  return <span>vence a {date(iso)}</span>;
}

export function Timeline({ milestones }: { milestones: Milestone[] }) {
  const current = milestones.findIndex((m) => !m.doneAt);
  return (
    <ol className="relative">
      {milestones.map((m, i) => {
        const state = m.doneAt ? "done" : i === current ? "current" : "todo";
        const late = !m.doneAt && daysUntil(m.due) < 0;
        return (
          <li key={m.id} className="relative flex gap-4 pb-7 last:pb-0">
            {i < milestones.length - 1 && (
              <span aria-hidden className={`absolute left-[0.6875rem] top-6 h-[calc(100%-1.25rem)] w-px ${m.doneAt ? "bg-brand" : "bg-line"}`} />
            )}
            <span
              aria-hidden
              className={`relative z-10 mt-0.5 grid size-[1.375rem] shrink-0 place-items-center rounded-full border-2 ${
                state === "done" ? "border-brand bg-brand text-white" : state === "current" ? "border-brand bg-white" : "border-line bg-white"
              }`}
            >
              {state === "done" && (
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m2.5 6.2 2.3 2.3 4.7-4.9" /></svg>
              )}
              {state === "current" && <span className="size-2 rounded-full bg-brand" />}
            </span>
            <div className="min-w-0">
              <p className={`font-medium ${state === "todo" ? "text-ink-soft" : "text-ink"}`}>
                {m.title}
                <span className="sr-only">{state === "done" ? " (concluído)" : state === "current" ? " (em curso)" : " (por fazer)"}</span>
              </p>
              {m.description && <p className="mt-0.5 text-sm text-ink-mute">{m.description}</p>}
              <p className={`mt-1 text-sm ${late ? "text-bad" : "text-ink-mute"}`}>
                {m.doneAt ? `Concluído a ${date(m.doneAt)}` : late ? `Previsto para ${date(m.due)} — em atraso` : `Previsto para ${date(m.due)}`}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
