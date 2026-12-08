"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { chrome, routes, type Locale } from "@/lib/i18n";

// Leva para a mesma página na outra língua (ou para o início, se não houver par).
export function LangSwitch({ locale }: { locale: Locale }) {
  const path = usePathname();
  const other: Locale = locale === "pt" ? "en" : "pt";
  const key = (Object.keys(routes[locale]) as (keyof (typeof routes)["pt"])[]).find(
    (k) => routes[locale][k] === path,
  );
  const href = routes[other][key ?? "home"];
  const t = chrome[locale].switchTo;
  return (
    <Link
      href={href}
      hrefLang={other === "pt" ? "pt-CV" : "en"}
      lang={other}
      title={t.title}
      className="inline-flex h-9 items-center rounded-full px-2.5 text-sm text-ink-soft hover:text-ink"
    >
      <span className="hidden sm:inline">{t.label}</span>
      <span className="sm:hidden">{other.toUpperCase()}</span>
    </Link>
  );
}
