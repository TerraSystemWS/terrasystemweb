import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { getInvoices, getSession, getTickets, USING_MOCK } from "@/lib/api";
import { isPayable } from "@/lib/format";
import { logout } from "./actions";
import { PortalNav } from "./PortalNav";

export const metadata: Metadata = { title: { default: "Área de cliente", template: "%s · Área de cliente" }, robots: { index: false } };

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/entrar");
  const [invoices, tickets] = await Promise.all([getInvoices(), getTickets()]);
  const payable = invoices.filter((i) => isPayable(i.status)).length;
  const waiting = tickets.filter((t) => t.status === "AGUARDA_CLIENTE").length;

  return (
    <div className="min-h-dvh bg-paper">
      {USING_MOCK && (
        <p className="bg-mist/50 px-5 py-1.5 text-center text-xs text-brand-deep">
          Dados de exemplo: o sistema de faturação ainda não está ligado. Nada aqui é cobrado.
        </p>
      )}
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-4 px-5 sm:px-8">
          <Logo suffix="Cliente" href="/portal" />
          <div className="flex items-center gap-4">
            <div className="hidden text-right text-sm leading-tight sm:block">
              <p className="font-medium">{session.name}</p>
              <p className="text-ink-mute">{session.company}</p>
            </div>
            <form action={logout}>
              <button type="submit" className="btn btn-ghost btn-sm">Sair</button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[84rem] gap-8 px-5 py-8 sm:px-8 md:grid-cols-[12rem_1fr] md:py-12">
        <aside className="md:sticky md:top-8 md:self-start">
          <PortalNav payable={payable} waiting={waiting} />
        </aside>
        <main id="conteudo" className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
