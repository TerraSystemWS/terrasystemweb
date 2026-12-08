"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/arquivo";

// Índice da página com o cabeçalho visível realçado (scrollspy).
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const onScroll = () => {
      let current = els[0]?.id;
      for (const el of els) if (el.getBoundingClientRect().top < 120) current = el.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (items.length === 0) return null;
  return (
    <nav aria-label="Nesta página" className="text-sm">
      <p className="mb-3 font-medium text-ink">Nesta página</p>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i.id} className={i.depth === 3 ? "pl-3" : ""}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={active === i.id ? "font-medium text-brand" : "text-ink-mute hover:text-ink"}
            >
              {i.text}
            </a>
          </li>
        ))}
      </ul>
      <a href="#conteudo" className="mt-6 inline-block text-ink-mute hover:text-ink">Voltar ao topo</a>
    </nav>
  );
}
