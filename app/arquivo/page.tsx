import Link from "next/link";
import { SECTIONS, listDocs } from "@/lib/arquivo";

export const metadata = { title: "Arquivo técnico" };

export default function ArquivoIndex() {
  const docs = listDocs();
  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-5xl font-semibold leading-none md:text-6xl">Arquivo técnico</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
        O trabalho da TerraSystem documentado como se documenta software: o problema, a arquitetura, as decisões e o
        estado atual de cada sistema. Pesquise com <kbd className="rounded border border-line bg-white px-1.5 font-mono text-sm">⌘K</kbd>.
      </p>

      <div className="mt-14 space-y-14">
        {SECTIONS.map((s) => {
          const items = docs.filter((d) => d.section === s.id);
          if (!items.length) return null;
          return (
            <section key={s.id} aria-labelledby={`s-${s.id}`}>
              <h2 id={`s-${s.id}`} className="font-display text-2xl font-semibold">{s.title}</h2>
              <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
                {items.map((d) => (
                  <li key={d.slug} className="bg-white">
                    <Link href={`/arquivo/${d.slug}` as never} className="block h-full p-6 hover:bg-paper/60">
                      <span className="flex items-baseline justify-between gap-4">
                        <span className="font-display text-lg font-semibold">{d.title}</span>
                        {d.year && <span className="shrink-0 text-sm text-ink-mute">{d.year}</span>}
                      </span>
                      <span className="mt-2 block text-[0.95rem] leading-relaxed text-ink-soft">{d.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
