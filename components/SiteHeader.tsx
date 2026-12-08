import Link from "next/link";
import { chrome, routes, type Locale } from "@/lib/i18n";
import { LangSwitch } from "./LangSwitch";
import { Logo, SearchButton } from "./Logo";

export function SiteHeader({ locale = "pt" }: { locale?: Locale }) {
  const t = chrome[locale];
  const r = routes[locale];
  const nav = [
    { href: r.services, label: t.nav.services },
    { href: r.lab, label: t.nav.lab },
    { href: r.about, label: t.nav.about },
    { href: r.contact, label: t.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8">
        <Logo href={r.home} />
        <nav aria-label={t.navLabel} className="hidden items-center gap-7 text-[0.95rem] text-ink-soft md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-ink">{n.label}</Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <LangSwitch locale={locale} />
          <SearchButton locale={locale} />
          {/* No telemóvel só o ícone, para o cabeçalho caber numa linha. */}
          <Link href="/portal" aria-label={t.clientArea} title={t.clientArea} className="btn btn-primary btn-sm ml-1 shrink-0 whitespace-nowrap max-sm:size-9 max-sm:justify-center max-sm:gap-0 max-sm:px-0">
            <svg aria-hidden className="sm:hidden" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></svg>
            <span className="max-sm:sr-only">{t.clientArea}</span>
          </Link>
        </div>
      </div>
      <nav aria-label={t.navLabelMobile} className="flex gap-5 overflow-x-auto border-t border-line/70 px-5 py-2.5 text-sm text-ink-soft md:hidden">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="shrink-0">{n.label}</Link>
        ))}
      </nav>
    </header>
  );
}
