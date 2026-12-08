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
    { href: r.ask, label: t.nav.ask },
    { href: r.about, label: t.nav.about },
    { href: r.contact, label: t.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[84rem] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo href={r.home} />
        <nav aria-label={t.navLabel} className="hidden items-center gap-7 text-[0.95rem] text-ink-soft md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-ink">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <LangSwitch locale={locale} />
          {locale === "pt" && <SearchButton />}
          <Link href="/portal" className="btn btn-primary btn-sm ml-1">{t.clientArea}</Link>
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
