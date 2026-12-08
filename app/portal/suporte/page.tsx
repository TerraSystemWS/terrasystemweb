import Link from "next/link";
import { TicketPill } from "@/components/portal";
import { getProjects, getTickets } from "@/lib/api";
import { dateTime, isOpen, ticketPriority } from "@/lib/format";
import type { Ticket } from "@/lib/types";
import { NewTicketForm } from "./TicketForms";

export const metadata = { title: "Suporte" };

type Props = { searchParams: Promise<{ projeto?: string }> };

export default async function Suporte({ searchParams }: Props) {
  const { projeto } = await searchParams;
  const [tickets, projects] = await Promise.all([getTickets(), getProjects()]);
  const name = (id: string) => projects.find((p) => p.id === id)?.name ?? id;
  const open = tickets.filter((t) => isOpen(t.status));
  const closed = tickets.filter((t) => !isOpen(t.status));

  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-4xl font-semibold">Suporte</h1>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Pedidos de correção, dúvidas e alterações aos seus sistemas. Os tempos de resposta são os do contrato de manutenção.
        </p>
      </div>

      <section aria-labelledby="abertos">
        <h2 id="abertos" className="font-display text-2xl font-semibold">Em aberto</h2>
        {open.length ? <TicketList tickets={open} name={name} /> : <p className="mt-4 text-ink-soft">Não tem pedidos em aberto.</p>}
      </section>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <section aria-labelledby="novo-t" id="novo" className="scroll-mt-8 rounded-2xl border border-line bg-white p-6 md:p-8">
          <h2 id="novo-t" className="font-display text-2xl font-semibold">Novo pedido</h2>
          <div className="mt-6">
            <NewTicketForm projects={projects.map((p) => ({ id: p.id, name: p.name, code: p.code }))} defaultProject={projeto} />
          </div>
        </section>
        <section aria-labelledby="tempos" className="self-start rounded-2xl border border-line bg-white p-6">
          <h2 id="tempos" className="font-display text-xl font-semibold">Tempos de resposta</h2>
          <table className="mt-4 w-full text-sm">
            <thead className="text-left text-ink-mute">
              <tr><th className="pb-2 font-normal">Gravidade</th><th className="pb-2 font-normal">Resposta</th><th className="pb-2 font-normal">Resolução</th></tr>
            </thead>
            <tbody>
              {Object.values(ticketPriority).map((p) => (
                <tr key={p.label} className="border-t border-line">
                  <td className="py-2 font-medium">{p.label}</td>
                  <td className="py-2">{p.response}</td>
                  <td className="py-2">{p.resolution}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-ink-mute">Para uma falha crítica fora de horas, envie o pedido aqui e escreva também para terra.systemltd@gmail.com.</p>
        </section>
      </div>

      {closed.length > 0 && (
        <section aria-labelledby="resolvidos">
          <h2 id="resolvidos" className="font-display text-2xl font-semibold">Resolvidos</h2>
          <TicketList tickets={closed} name={name} />
        </section>
      )}
    </div>
  );
}

function TicketList({ tickets, name }: { tickets: Ticket[]; name: (id: string) => string }) {
  return (
    <ul className="mt-5 divide-y divide-line rounded-2xl border border-line bg-white">
      {tickets.map((t) => (
        <li key={t.id}>
          <Link href={`/portal/suporte/${t.id}`} className="flex flex-wrap items-center justify-between gap-4 p-5 hover:bg-paper/50">
            <div className="min-w-0">
              <p className="font-medium">{t.subject}</p>
              <p className="mt-0.5 text-sm text-ink-mute">
                {t.number}, {name(t.projectId)}, gravidade {ticketPriority[t.priority].label.toLowerCase()}, atualizado a {dateTime(t.updatedAt)}
              </p>
            </div>
            <TicketPill status={t.status} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
