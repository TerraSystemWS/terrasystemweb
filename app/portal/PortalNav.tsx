"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/portal", label: "Resumo", exact: true },
  { href: "/portal/projetos", label: "Projetos" },
  { href: "/portal/faturas", label: "Faturas" },
] as const;

export function PortalNav({ payable }: { payable: number }) {
  const path = usePathname();
  return (
    <nav aria-label="Área de cliente" className="flex gap-1 md:flex-col">
      {items.map((i) => {
        const active = "exact" in i ? path === i.href : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-[0.95rem] ${
              active ? "bg-white font-medium text-ink shadow-[0_0_0_1px_var(--color-line)]" : "text-ink-soft hover:bg-white/60 hover:text-ink"
            }`}
          >
            {i.label}
            {i.href === "/portal/faturas" && payable > 0 && (
              <span className="rounded-full bg-warn-bg px-1.5 text-xs font-medium text-warn" aria-label={`${payable} por pagar`}>{payable}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
