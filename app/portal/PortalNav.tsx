"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/portal", label: "Resumo", exact: true },
  { href: "/portal/projetos", label: "Projetos" },
  { href: "/portal/faturas", label: "Faturas" },
  { href: "/portal/suporte", label: "Suporte" },
  { href: "/portal/documentos", label: "Documentos" },
] as const;

export function PortalNav({ payable, waiting }: { payable: number; waiting: number }) {
  const path = usePathname();
  return (
    <nav aria-label="Área de cliente" className="-mx-1 flex gap-1 overflow-x-auto px-1 md:flex-col md:overflow-visible">
      {items.map((i) => {
        const active = "exact" in i ? path === i.href : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center justify-between gap-3 rounded-lg px-3 py-2 text-[0.95rem] ${
              active ? "bg-white font-medium text-ink shadow-[0_0_0_1px_var(--color-line)]" : "text-ink-soft hover:bg-white/60 hover:text-ink"
            }`}
          >
            {i.label}
            {i.href === "/portal/faturas" && payable > 0 && (
              <span className="rounded-full bg-warn-bg px-1.5 text-xs font-medium text-warn" aria-label={`${payable} por pagar`}>{payable}</span>
            )}
            {i.href === "/portal/suporte" && waiting > 0 && (
              <span className="rounded-full bg-warn-bg px-1.5 text-xs font-medium text-warn" aria-label={`${waiting} a aguardar a sua resposta`}>{waiting}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
