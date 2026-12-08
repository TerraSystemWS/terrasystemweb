import Link from "next/link";
import { DueText, InvoicePill } from "@/components/portal";
import { checkoutHref, getInvoices } from "@/lib/api";
import { date, escudos, isPayable } from "@/lib/format";

export const metadata = { title: "Faturas" };

const filters = [
  { id: "todas", label: "Todas" },
  { id: "por-pagar", label: "Por pagar" },
  { id: "pagas", label: "Pagas" },
] as const;

export default async function Faturas({ searchParams }: { searchParams: Promise<{ estado?: string }> }) {
  const { estado = "todas" } = await searchParams;
  const all = await getInvoices();
  const list = all
    .filter((i) => (estado === "por-pagar" ? isPayable(i.status) : estado === "pagas" ? i.status === "PAID" : true))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const paidThisYear = all.filter((i) => i.status === "PAID" && i.paidAt?.startsWith(String(new Date().getFullYear()))).reduce((s, i) => s + i.amount, 0);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold">Faturas</h1>
        <p className="text-sm text-ink-mute">Pago este ano: <span className="font-medium text-ink">{escudos(paidThisYear)}</span></p>
      </div>

      <nav aria-label="Filtrar faturas" className="mt-6 flex gap-2">
        {filters.map((f) => (
          <Link
            key={f.id}
            href={f.id === "todas" ? "/portal/faturas" : `/portal/faturas?estado=${f.id}`}
            aria-current={estado === f.id ? "page" : undefined}
            className={`rounded-full px-3.5 py-1.5 text-sm ${estado === f.id ? "bg-ink text-white" : "border border-line bg-white text-ink-soft hover:border-sky"}`}
          >
            {f.label}
          </Link>
        ))}
      </nav>

      {list.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line p-10 text-center text-ink-soft">
          {estado === "por-pagar" ? "Não tem faturas por pagar." : "Não há faturas neste filtro."}
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[42rem] text-left text-[0.95rem]">
            <thead className="border-b border-line text-sm text-ink-mute">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Fatura</th>
                <th scope="col" className="px-5 py-3 font-medium">Emitida</th>
                <th scope="col" className="px-5 py-3 font-medium">Estado</th>
                <th scope="col" className="px-5 py-3 text-right font-medium">Valor</th>
                <th scope="col" className="px-5 py-3"><span className="sr-only">Ações</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {list.map((i) => (
                <tr key={i.id} className="align-top">
                  <td className="px-5 py-4">
                    <Link href={`/portal/faturas/${i.id}`} className="font-medium hover:text-brand">{i.number}</Link>
                    <p className="max-w-xs text-sm text-ink-mute">{i.description}</p>
                  </td>
                  <td className="px-5 py-4 text-ink-soft">{date(i.createdAt)}</td>
                  <td className="px-5 py-4">
                    <InvoicePill status={i.status} />
                    {i.status === "PENDING" && <p className="mt-1 text-sm text-ink-mute"><DueText iso={i.dueAt} /></p>}
                    {i.status === "PAID" && i.paidAt && <p className="mt-1 text-sm text-ink-mute">a {date(i.paidAt)}</p>}
                  </td>
                  <td className="px-5 py-4 text-right font-medium tabular-nums">{escudos(i.amount)}</td>
                  <td className="px-5 py-4 text-right">
                    {isPayable(i.status) ? (
                      <a href={checkoutHref(i)} className="btn btn-primary btn-sm">{i.status === "FAILED" ? "Tentar de novo" : "Pagar"}</a>
                    ) : (
                      <Link href={`/portal/faturas/${i.id}`} className="btn btn-ghost btn-sm">Ver</Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
