"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export type SidebarGroup = { id: string; title: string; docs: { slug: string; title: string; status?: string }[] };

export function Sidebar({ groups }: { groups: SidebarGroup[] }) {
  const path = usePathname();
  const details = useRef<HTMLDetailsElement>(null);
  // fecha o menu móvel depois de navegar
  useEffect(() => { if (details.current) details.current.open = false; }, [path]);

  const list = (
    <nav aria-label="Arquivo" className="space-y-7 text-[0.94rem]">
      <Link href="/arquivo" aria-current={path === "/arquivo" ? "page" : undefined} className={`block ${path === "/arquivo" ? "font-medium text-brand" : "text-ink-soft hover:text-ink"}`}>
        Índice
      </Link>
      {groups.map((g) => (
        <div key={g.id}>
          <p className="mb-2 font-medium text-ink">{g.title}</p>
          <ul className="space-y-0.5 border-l border-line">
            {g.docs.map((d) => {
              const href = `/arquivo/${d.slug}`;
              const active = path === href;
              return (
                <li key={d.slug}>
                  <Link
                    href={href as never}
                    aria-current={active ? "page" : undefined}
                    className={`-ml-px block border-l py-1 pl-4 ${active ? "border-brand font-medium text-brand" : "border-transparent text-ink-soft hover:border-sky hover:text-ink"}`}
                  >
                    {d.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <>
      <details ref={details} className="group rounded-xl border border-line bg-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
          Navegar no arquivo
          <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-open:rotate-180"><path d="m3 5 4 4 4-4" /></svg>
        </summary>
        <div className="border-t border-line px-4 py-5">{list}</div>
      </details>
      <div className="hidden lg:block">{list}</div>
    </>
  );
}
