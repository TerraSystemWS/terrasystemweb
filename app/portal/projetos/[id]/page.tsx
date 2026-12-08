import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InvoicePill, MilestoneBar, ProjectPill, Timeline } from "@/components/portal";
import { getInvoices, getProject } from "@/lib/api";
import { date, dateTime, escudos } from "@/lib/format";
import type { Deliverable } from "@/lib/types";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).id);
  return { title: p?.name ?? "Projeto" };
}

const kindLabel: Record<Deliverable["kind"], string> = { ambiente: "Ambiente", documento: "Documento", codigo: "Código", app: "Aplicação" };

export default async function Projeto({ params }: Props) {
  const { id } = await params;
  const [project, invoices] = await Promise.all([getProject(id), getInvoices()]);
  if (!project) notFound();
  const related = invoices.filter((i) => i.projectId === project.id);

  return (
    <div>
      <Link href="/portal/projetos" className="text-sm text-ink-mute hover:text-ink">Projetos</Link>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm text-ink-mute">{project.code}</p>
          <h1 className="font-display text-4xl font-semibold">{project.name}</h1>
          <p className="mt-3 text-ink-soft">{project.summary}</p>
        </div>
        <ProjectPill status={project.status} />
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
        <Fact label="Início" value={date(project.startedAt)} />
        <Fact label={project.deliveredAt ? "Entregue" : "Prazo"} value={project.deliveredAt ? date(project.deliveredAt) : project.dueAt ? date(project.dueAt) : "Contínuo"} />
        <Fact label="Marcos" value={`${project.milestones.filter((m) => m.doneAt).length} de ${project.milestones.length}`} />
        <Fact label="Tecnologia" value={project.stack.slice(0, 2).join(", ")} />
      </dl>

      {project.sla && (
        <section aria-labelledby="sla" className="mt-8 rounded-2xl border border-line bg-white p-6">
          <h2 id="sla" className="font-display text-xl font-semibold">Contrato de manutenção</h2>
          <dl className="mt-5 grid gap-6 sm:grid-cols-4">
            <div>
              <dt className="text-sm text-ink-mute">Disponibilidade, último mês</dt>
              <dd className={`mt-1 font-display text-2xl font-semibold ${project.sla.availabilityLastMonth >= project.sla.availabilityTarget ? "text-ok" : "text-bad"}`}>
                {project.sla.availabilityLastMonth.toLocaleString("pt-PT")}%
              </dd>
              <dd className="text-sm text-ink-mute">objetivo {project.sla.availabilityTarget.toLocaleString("pt-PT")}%</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-mute">Último backup</dt>
              <dd className="mt-1 font-medium">{dateTime(project.sla.lastBackupAt)}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-mute">Último teste de recuperação</dt>
              <dd className="mt-1 font-medium">{date(project.sla.lastRestoreTestAt)}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-mute">Pedidos em aberto</dt>
              <dd className="mt-1 font-medium">{project.sla.openTickets}</dd>
            </div>
          </dl>
        </section>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <section aria-labelledby="marcos" className="rounded-2xl border border-line bg-white p-6">
          <h2 id="marcos" className="font-display text-xl font-semibold">Marcos</h2>
          <div className="mt-4"><MilestoneBar milestones={project.milestones} /></div>
          <div className="mt-6"><Timeline milestones={project.milestones} /></div>
        </section>

        <div className="space-y-8">
          <section aria-labelledby="registo" className="rounded-2xl border border-line bg-white p-6">
            <h2 id="registo" className="font-display text-xl font-semibold">Registo</h2>
            <ol className="mt-4 space-y-5">
              {project.updates.map((u) => (
                <li key={u.date}>
                  <p className="text-sm text-ink-mute"><time dateTime={u.date}>{dateTime(u.date)}</time>, {u.author}</p>
                  <p className="mt-1 text-ink-soft">{u.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="entregas" className="rounded-2xl border border-line bg-white p-6">
            <h2 id="entregas" className="font-display text-xl font-semibold">Entregas</h2>
            <ul className="mt-4 divide-y divide-line">
              {project.deliverables.map((d) => (
                <li key={d.name} className="flex items-center justify-between gap-4 py-3">
                  <div>
                    {d.url ? (
                      <a href={d.url} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline">{d.name}</a>
                    ) : (
                      <p className="font-medium">{d.name}</p>
                    )}
                    {d.note && <p className="text-sm text-ink-mute">{d.note}</p>}
                  </div>
                  <span className="text-sm text-ink-mute">{kindLabel[d.kind]}</span>
                </li>
              ))}
            </ul>
          </section>

          {related.length > 0 && (
            <section aria-labelledby="faturas" className="rounded-2xl border border-line bg-white p-6">
              <h2 id="faturas" className="font-display text-xl font-semibold">Faturas deste projeto</h2>
              <ul className="mt-4 divide-y divide-line">
                {related.map((i) => (
                  <li key={i.id}>
                    <Link href={`/portal/faturas/${i.id}`} className="flex items-center justify-between gap-4 py-3 hover:text-brand">
                      <span>
                        <span className="block font-medium">{i.number}</span>
                        <span className="text-sm text-ink-mute">{escudos(i.amount)}</span>
                      </span>
                      <InvoicePill status={i.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white p-4">
      <dt className="text-sm text-ink-mute">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
