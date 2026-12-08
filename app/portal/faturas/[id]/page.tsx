import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DueText, InvoicePill } from "@/components/portal";
import { checkoutHref, getInvoice, getProject, getSession } from "@/lib/api";
import { date, escudos, isPayable } from "@/lib/format";
import { PrintButton } from "./PrintButton";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ pagamento?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const i = /^\d+$/.test((await params).id) ? await getInvoice(Number((await params).id)) : null;
  return { title: i?.number ?? "Fatura" };
}

export default async function Fatura({ params, searchParams }: Props) {
  const { id } = await params;
  const { pagamento } = await searchParams;
  if (!/^\d+$/.test(id)) notFound();
  const invoice = await getInvoice(Number(id));
  if (!invoice) notFound();
  const [project, session] = await Promise.all([invoice.projectId ? getProject(invoice.projectId) : null, getSession()]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/portal/faturas" className="text-sm text-ink-mute hover:text-ink">Faturas</Link>
        <PrintButton />
      </div>

      {pagamento === "aprovado" && (
        <p role="status" className="mt-4 rounded-xl bg-ok-bg px-4 py-3 text-ok print:hidden">Pagamento aprovado. O recibo fica disponível nesta página.</p>
      )}
      {pagamento === "cancelado" && (
        <p role="status" className="mt-4 rounded-xl bg-warn-bg px-4 py-3 text-warn print:hidden">Pagamento cancelado. A fatura continua por pagar; pode tentar de novo quando quiser.</p>
      )}

      <article className="mt-4 rounded-2xl border border-line bg-white p-6 md:p-10 print:border-0 print:p-0">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-8">
          <div>
            <span className="logo-mark size-10 text-brand" aria-hidden />
            <p className="mt-3 font-display text-lg font-semibold">TerraSystem — Soluções Informáticas, Lda</p>
            <p className="text-sm text-ink-mute">NIF 282670009, Fazenda, Rua Caixa Económica, Praia</p>
          </div>
          <div className="text-right">
            <h1 className="font-display text-3xl font-semibold">{invoice.number}</h1>
            <div className="mt-2"><InvoicePill status={invoice.status} /></div>
          </div>
        </header>

        <dl className="grid gap-6 border-b border-line py-8 sm:grid-cols-4">
          <div className="sm:col-span-2">
            <dt className="text-sm text-ink-mute">Cliente</dt>
            <dd className="mt-1 font-medium">{session?.company}</dd>
            <dd className="text-sm text-ink-soft">{session?.name}, {session?.email}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-mute">Emitida</dt>
            <dd className="mt-1">{date(invoice.createdAt)}</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-mute">{invoice.status === "PAID" ? "Paga" : "Vencimento"}</dt>
            <dd className="mt-1">{invoice.status === "PAID" && invoice.paidAt ? date(invoice.paidAt) : date(invoice.dueAt)}</dd>
          </div>
          {project && (
            <div className="sm:col-span-4">
              <dt className="text-sm text-ink-mute">Projeto</dt>
              <dd className="mt-1"><Link href={`/portal/projetos/${project.id}`} className="text-brand hover:underline">{project.code}, {project.name}</Link></dd>
            </div>
          )}
        </dl>

        <table className="mt-6 w-full text-left">
          <thead className="text-sm text-ink-mute">
            <tr>
              <th scope="col" className="pb-3 font-medium">Descrição</th>
              <th scope="col" className="pb-3 text-right font-medium">Qtd.</th>
              <th scope="col" className="pb-3 text-right font-medium">Preço</th>
              <th scope="col" className="pb-3 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-y border-line">
            {invoice.lines.map((l) => (
              <tr key={l.description}>
                <td className="py-3 pr-4">{l.description}</td>
                <td className="py-3 text-right tabular-nums">{l.quantity}</td>
                <td className="py-3 text-right tabular-nums">{escudos(l.unitAmount)}</td>
                <td className="py-3 text-right tabular-nums">{escudos(l.quantity * l.unitAmount)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={3} className="pt-4 text-right font-medium">Total</th>
              <td className="pt-4 text-right font-display text-2xl font-semibold tabular-nums">{escudos(invoice.amount)}</td>
            </tr>
          </tfoot>
        </table>

        <p className="mt-8 text-sm text-ink-mute">Referência de pagamento: <span className="font-mono text-ink">{invoice.merchantRef}</span></p>
      </article>

      {isPayable(invoice.status) && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-6 print:hidden">
          <div>
            <p className="font-medium">
              {invoice.status === "FAILED" ? "O último pagamento falhou." : <>Esta fatura <DueText iso={invoice.dueAt} />.</>}
            </p>
            <p className="text-sm text-ink-mute">Pagamento seguro com cartão Vinti4, através da SISP. Também pode pagar por transferência bancária, indicando a referência.</p>
          </div>
          <a href={checkoutHref(invoice)} className="btn btn-primary">Pagar {escudos(invoice.amount)} com Vinti4</a>
        </div>
      )}
    </div>
  );
}
