import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TicketPill } from "@/components/portal";
import { getProject, getTicket } from "@/lib/api";
import { dateTime, ticketPriority } from "@/lib/format";
import { ReplyForm } from "../TicketForms";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTicket((await params).id);
  return { title: t ? `${t.number}: ${t.subject}` : "Pedido de suporte" };
}

// Diferença em horas/dias úteis seria o ideal; aqui basta a duração corrida.
function elapsed(from: string, to: string): string {
  const min = Math.round((new Date(to).getTime() - new Date(from).getTime()) / 60_000);
  if (min < 60) return `${min} min`;
  const h = Math.round(min / 60);
  return h < 48 ? `${h} h` : `${Math.round(h / 24)} dias`;
}

export default async function Pedido({ params }: Props) {
  const ticket = await getTicket((await params).id);
  if (!ticket) notFound();
  const project = await getProject(ticket.projectId);
  const p = ticketPriority[ticket.priority];

  return (
    <div>
      <Link href="/portal/suporte" className="text-sm text-ink-mute hover:text-ink">Suporte</Link>
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-sm text-ink-mute">{ticket.number}</p>
          <h1 className="font-display text-3xl font-semibold md:text-4xl">{ticket.subject}</h1>
        </div>
        <TicketPill status={ticket.status} />
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
        <Fact label="Projeto" value={project ? <Link href={`/portal/projetos/${project.id}`} className="text-brand hover:underline">{project.name}</Link> : ticket.projectId} />
        <Fact label="Gravidade" value={`${p.label}, resposta ${p.response}`} />
        <Fact label="Aberto" value={dateTime(ticket.createdAt)} />
        <Fact
          label={ticket.resolvedAt ? "Resolvido em" : "Primeira resposta"}
          value={ticket.resolvedAt ? elapsed(ticket.createdAt, ticket.resolvedAt) : ticket.firstResponseAt ? `ao fim de ${elapsed(ticket.createdAt, ticket.firstResponseAt)}` : "a aguardar"}
        />
      </dl>

      <section aria-labelledby="historico" className="mt-8 max-w-3xl">
        <h2 id="historico" className="font-display text-xl font-semibold">Histórico</h2>
        <ol className="mt-5 space-y-4">
          {ticket.messages.map((m) => (
            <li key={m.date} className={`rounded-2xl border p-5 ${m.from === "terrasystem" ? "border-mist bg-white" : "border-line bg-paper-deep/50"}`}>
              <p className="text-sm text-ink-mute">
                <span className="font-medium text-ink">{m.from === "terrasystem" ? `${m.author}, TerraSystem` : "Você"}</span>
                {", "}
                <time dateTime={m.date}>{dateTime(m.date)}</time>
              </p>
              <p className="mt-2 leading-relaxed text-ink-soft">{m.text}</p>
            </li>
          ))}
        </ol>
        {ticket.status !== "RESOLVIDO" ? (
          <div className="mt-6 rounded-2xl border border-line bg-white p-5">
            <ReplyForm ticketId={ticket.id} />
          </div>
        ) : (
          <p className="mt-6 text-sm text-ink-mute">
            Pedido resolvido. Se o problema voltar, <Link href={`/portal/suporte?projeto=${ticket.projectId}#novo`} className="text-brand hover:underline">abra um novo pedido</Link> e indique o número {ticket.number}.
          </p>
        )}
      </section>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="bg-white p-4">
      <dt className="text-sm text-ink-mute">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
