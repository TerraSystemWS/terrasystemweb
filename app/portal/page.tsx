import Link from "next/link";
import { DueText, MilestoneBar, ProjectPill, TicketPill, nextMilestone } from "@/components/portal";
import { checkoutHref, getInvoices, getProjects, getSession, getTickets } from "@/lib/api";
import { date, dateTime, escudos, isOpen, isPayable } from "@/lib/format";

export const metadata = { title: "Resumo" };

export default async function PortalHome() {
  const [session, projects, invoices, tickets] = await Promise.all([getSession(), getProjects(), getInvoices(), getTickets()]);
  const openTickets = tickets.filter((t) => isOpen(t.status));
  const payable = invoices.filter((i) => isPayable(i.status)).sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  const total = payable.reduce((s, i) => s + i.amount, 0);
  const updates = projects
    .flatMap((p) => p.updates.map((u) => ({ ...u, project: p })))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);
  const first = session?.name.split(" ")[0];

  return (
    <div className="space-y-12">
      <h1 className="font-display text-4xl font-semibold">Olá, {first}.</h1>

      {payable.length > 0 && (
        <section aria-labelledby="pagar" className="rounded-2xl border border-line bg-white">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line p-6">
            <div>
              <h2 id="pagar" className="font-sans text-sm font-medium text-ink-mute">Por pagar</h2>
              <p className="mt-1 font-display text-3xl font-semibold">{escudos(total)}</p>
            </div>
            <Link href="/portal/faturas?estado=por-pagar" className="text-sm text-brand hover:underline">Ver todas as faturas</Link>
          </div>
          <ul className="divide-y divide-line">
            {payable.map((i) => (
              <li key={i.id} className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
                <div className="min-w-0">
                  <Link href={`/portal/faturas/${i.id}`} className="font-medium hover:text-brand">{i.description}</Link>
                  <p className="text-sm text-ink-mute">
                    {i.number}, {i.status === "FAILED" ? <span className="text-bad">o último pagamento falhou</span> : <DueText iso={i.dueAt} />}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-medium tabular-nums">{escudos(i.amount)}</span>
                  <a href={checkoutHref(i)} className="btn btn-primary btn-sm">{i.status === "FAILED" ? "Tentar de novo" : "Pagar"}</a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="projetos">
        <div className="flex items-baseline justify-between">
          <h2 id="projetos" className="font-display text-2xl font-semibold">Projetos</h2>
          <Link href="/portal/projetos" className="text-sm text-brand hover:underline">Ver todos</Link>
        </div>
        <ul className="mt-5 grid gap-4 lg:grid-cols-3">
          {projects.map((p) => {
            const next = nextMilestone(p);
            return (
              <li key={p.id}>
                <Link href={`/portal/projetos/${p.id}`} className="block h-full rounded-2xl border border-line bg-white p-6 hover:border-sky">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm text-ink-mute">{p.code}</p>
                    <ProjectPill status={p.status} />
                  </div>
                  <p className="mt-2 font-display text-xl font-semibold">{p.name}</p>
                  <div className="mt-5"><MilestoneBar milestones={p.milestones} /></div>
                  <p className="mt-4 border-t border-line pt-4 text-sm text-ink-soft">
                    {p.sla
                      ? `Disponibilidade no último mês: ${p.sla.availabilityLastMonth.toLocaleString("pt-PT")}%`
                      : next
                        ? <>Próximo: {next.title}, {date(next.due)}</>
                        : p.deliveredAt ? `Entregue a ${date(p.deliveredAt)}` : "Sem marcos pendentes"}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {openTickets.length > 0 && (
        <section aria-labelledby="suporte">
          <div className="flex items-baseline justify-between">
            <h2 id="suporte" className="font-display text-2xl font-semibold">Pedidos de suporte em aberto</h2>
            <Link href="/portal/suporte#novo" className="text-sm text-brand hover:underline">Novo pedido</Link>
          </div>
          <ul className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white">
            {openTickets.map((t) => (
              <li key={t.id}>
                <Link href={`/portal/suporte/${t.id}`} className="flex flex-wrap items-center justify-between gap-4 p-5 hover:bg-paper/50">
                  <span className="min-w-0">
                    <span className="block font-medium">{t.subject}</span>
                    <span className="text-sm text-ink-mute">{t.number}, atualizado a {dateTime(t.updatedAt)}</span>
                  </span>
                  <TicketPill status={t.status} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="novidades">
        <h2 id="novidades" className="font-display text-2xl font-semibold">Últimas novidades</h2>
        <ol className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white">
          {updates.map((u) => (
            <li key={u.date + u.project.id} className="grid gap-1 p-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <time dateTime={u.date} className="text-sm text-ink-mute">{dateTime(u.date)}</time>
              <div>
                <Link href={`/portal/projetos/${u.project.id}`} className="text-sm font-medium text-brand hover:underline">{u.project.name}</Link>
                <p className="mt-1 text-ink-soft">{u.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
