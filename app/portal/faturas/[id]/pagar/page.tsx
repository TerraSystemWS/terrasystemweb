import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getInvoice, USING_MOCK } from "@/lib/api";
import { escudos, isPayable } from "@/lib/format";
import { simulatePayment } from "../../../actions";

export const metadata = { title: "Pagamento" };

// Só existe em modo demonstração. Com o backend ligado, o botão "Pagar" aponta
// diretamente para GET /api/pagu/invoices/{id}/checkout no core-api, que devolve o
// formulário que redireciona para o Vinti4.
export default async function Pagar({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!USING_MOCK || !/^\d+$/.test(id)) notFound();
  const invoice = await getInvoice(Number(id));
  if (!invoice) notFound();
  if (!isPayable(invoice.status)) redirect(`/portal/faturas/${invoice.id}` as never);

  return (
    <div className="mx-auto max-w-lg">
      <Link href={`/portal/faturas/${invoice.id}`} className="text-sm text-ink-mute hover:text-ink">{invoice.number}</Link>
      <div className="mt-4 rounded-2xl border border-line bg-white p-8">
        <h1 className="font-display text-3xl font-semibold">Simulação de pagamento</h1>
        <p className="mt-3 text-ink-soft">
          Aqui o cliente seria levado para a página segura do Vinti4 (SISP) para introduzir o cartão. Nesta demonstração
          nenhum cartão é pedido; escolha o resultado que quer ver.
        </p>
        <dl className="mt-6 grid grid-cols-[7rem_1fr] gap-y-2 rounded-xl bg-paper p-4 text-sm">
          <dt className="text-ink-mute">Fatura</dt><dd>{invoice.number}</dd>
          <dt className="text-ink-mute">Referência</dt><dd className="font-mono">{invoice.merchantRef}</dd>
          <dt className="text-ink-mute">Valor</dt><dd className="font-medium">{escudos(invoice.amount)}</dd>
        </dl>
        <form action={simulatePayment} className="mt-8 flex flex-wrap gap-3">
          <input type="hidden" name="id" value={invoice.id} />
          <button type="submit" name="outcome" value="approved" className="btn btn-primary">Simular pagamento aprovado</button>
          <button type="submit" name="outcome" value="cancelled" className="btn btn-ghost">Simular cancelamento</button>
        </form>
      </div>
    </div>
  );
}
