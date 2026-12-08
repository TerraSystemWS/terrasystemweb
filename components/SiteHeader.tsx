import Link from "next/link";
import { Logo, SearchButton } from "./Logo";

const nav = [
  { href: "/#servicos", label: "Serviços" },
  { href: "/laboratorio", label: "Laboratório" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contacto", label: "Contacto" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-7 text-[0.95rem] text-ink-soft md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-ink">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <SearchButton />
          <Link href="/portal" className="btn btn-primary btn-sm">Área de cliente</Link>
        </div>
      </div>
      <nav aria-label="Principal (móvel)" className="flex gap-5 overflow-x-auto border-t border-line/70 px-5 py-2.5 text-sm text-ink-soft md:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="shrink-0">{n.label}</Link>
        ))}
      </nav>
    </header>
  );
}
