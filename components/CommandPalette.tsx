"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

export type PaletteEntry = {
  href: string;
  title: string;
  section: string;
  summary?: string;
  keywords?: string;
  // Só para as páginas do site; as do arquivo (em português) aparecem nas duas línguas.
  locale?: "pt" | "en";
};

const ui = {
  pt: {
    label: "Pesquisar",
    placeholder: "Pesquisar páginas, projetos, tecnologias…",
    empty: (q: string) => `Nada encontrado para “${q}”. Experimente o nome de um cliente ou de uma tecnologia.`,
  },
  en: {
    label: "Search",
    placeholder: "Search pages, projects, technologies…",
    empty: (q: string) => `Nothing found for “${q}”. Try a client or a technology name.`,
  },
};

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function score(e: PaletteEntry, q: string): number {
  const t = norm(e.title);
  if (t.startsWith(q)) return 3;
  if (t.includes(q)) return 2;
  if (norm(`${e.summary ?? ""} ${e.keywords ?? ""} ${e.section}`).includes(q)) return 1;
  return 0;
}

// Abre com ⌘K / Ctrl K, "/" ou com qualquer botão [data-open-palette].
// É também a porta discreta para o Arquivo: escrever "arquivo" mostra-o.
export function CommandPalette({ entries }: { entries: PaletteEntry[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";
  const t = ui[locale];
  const pool = useMemo(() => entries.filter((e) => !e.locale || e.locale === locale), [entries, locale]);
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return pool.filter((e) => e.section === "Site").slice(0, 7);
    return pool
      .map((e) => ({ e, s: score(e, q) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 9)
      .map((r) => r.e);
  }, [pool, query]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      const typing = ev.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName);
      if ((ev.key === "k" && (ev.metaKey || ev.ctrlKey)) || (ev.key === "/" && !typing)) {
        ev.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onClick = (ev: MouseEvent) => {
      if ((ev.target as HTMLElement).closest("[data-open-palette]")) setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => input.current?.focus());
    } else if (!open && d.open) d.close();
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href as never);
  };

  return (
    <dialog
      ref={dialog}
      onClose={close}
      onClick={(e) => e.target === dialog.current && close()}
      aria-label={t.label}
      className="m-0 mx-auto mt-[12vh] w-[min(40rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-xl border border-line bg-white p-0 text-ink shadow-[0_24px_60px_-20px_rgba(13,34,54,0.45)] backdrop:bg-night/40 backdrop:backdrop-blur-[2px]"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink-mute"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            if (e.key === "Enter" && results[active]) go(results[active].href);
          }}
          placeholder={t.placeholder}
          className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-ink-mute"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
        />
        <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs text-ink-mute">Esc</kbd>
      </div>
      <ul id={listId} role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
        {results.length === 0 && (
          <li className="px-3 py-8 text-center text-sm text-ink-mute">{t.empty(query)}</li>
        )}
        {results.map((r, i) => (
          <li
            key={r.href}
            id={`${listId}-${i}`}
            role="option"
            aria-selected={i === active}
            onMouseMove={() => setActive(i)}
            onClick={() => go(r.href)}
            className={`flex cursor-pointer items-baseline justify-between gap-4 rounded-lg px-3 py-2.5 ${i === active ? "bg-paper-deep" : ""}`}
          >
            <span className="min-w-0">
              <span className="block font-medium">{r.title}</span>
              {r.summary && <span className="block truncate text-sm text-ink-mute">{r.summary}</span>}
            </span>
            <span className="shrink-0 text-xs text-ink-mute">{r.section}</span>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
