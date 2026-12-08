"use client";

import { useId, useState } from "react";

// "O que fazemos": quatro áreas em separadores; cada uma mostra um exemplo concreto
// do trabalho (um diagrama, uma extração, um painel, um registo) em vez de ícones.

import type { Locale } from "@/lib/i18n";

type Area = { id: string; title: string; lead: string; items: string[]; Panel: (p: { l: Locale }) => React.ReactElement };

const copy = {
  pt: {
    areas: "Áreas",
    software: {
      title: "Software à medida",
      lead: "Sites, painéis de gestão e APIs desenhados para o modo como a sua instituição trabalha. A equipa publica sozinha; o código e a documentação ficam consigo.",
      items: ["Next.js e React", "Spring Boot e PostgreSQL", "Apps Android e iOS em Flutter"],
    },
    ia: {
      title: "Inteligência artificial aplicada",
      lead: "Modelos de linguagem onde poupam horas de trabalho repetitivo: pesquisa que entende o que se procura, classificação de documentos e extração de dados de fichas. Sempre com revisão humana.",
      items: ["Pesquisa semântica", "Classificação e extração", "Assistentes internos com Claude"],
    },
    cloud: {
      title: "Cloud e operações",
      lead: "Alojamento em AWS, Google Cloud, Vercel ou nos servidores da instituição. Backups diários fora do servidor, monitorização contínua e tempos de resposta escritos em contrato.",
      items: ["AWS, Google Cloud, Vercel", "Backups e testes de recuperação", "SLA de 99,5%"],
    },
    inst: {
      title: "Sistemas para instituições",
      lead: "Catálogos de bibliotecas, plataformas de candidaturas e votação, faturação e pagamentos com Vinti4. Instalamos, migramos os dados e formamos as equipas.",
      items: ["Koha (bibliotecas)", "Candidaturas e júris", "Pagamentos Vinti4 / SISP"],
    },
    arch: {
      title: "Arquitetura típica: site, painel e app falam com a mesma API, que guarda os dados em PostgreSQL e os ficheiros em armazenamento de objetos.",
      site: ["Site público", "Next.js"], panel: ["Painel", "gestão de conteúdos"], app: ["App móvel", "Flutter"],
      api: ["API", "Spring Boot, REST"], db: ["PostgreSQL", "dados"], files: ["S3 / Cloud Storage", "ficheiros e backups"],
      caption: "Uma API, vários canais. Uma app nova não obriga a reescrever o backend.",
    },
    extraction: "O modelo propõe os campos; uma pessoa confirma antes de gravar. O campo “revisto_por” fica vazio até lá.",
    ops: {
      availability: "Disponibilidade, novembro", target: "objetivo", days: "30 dias: 29 sem falhas, 1 com degradação parcial",
      from: "1 nov", to: "30 nov",
      rows: [["Backup da base de dados", "hoje, 03:00"], ["Certificado SSL", "válido até fev 2027"], ["Teste de recuperação completo", "14 set, 41 min"], ["Espaço em disco", "62% ocupado"]],
      caption: "O mesmo painel que cada cliente de manutenção vê na sua área.",
      value: "99,92%", targetValue: "99,5%",
    },
    catalog: { available: "Disponível, 2 exemplares", caption: "Um registo MARC 21 num catálogo Koha: o que o leitor vê em cima, o que o bibliotecário cataloga em baixo." },
  },
  en: {
    areas: "Areas",
    software: {
      title: "Custom software",
      lead: "Websites, admin panels and APIs designed around the way your organisation works. Your team publishes on its own; the code and documentation stay with you.",
      items: ["Next.js and React", "Spring Boot and PostgreSQL", "Android and iOS apps in Flutter"],
    },
    ia: {
      title: "Applied artificial intelligence",
      lead: "Language models where they save hours of repetitive work: search that understands what people look for, document classification and data extraction from forms. Always reviewed by a person.",
      items: ["Semantic search", "Classification and extraction", "Internal assistants with Claude"],
    },
    cloud: {
      title: "Cloud and operations",
      lead: "Hosting on AWS, Google Cloud, Vercel or the organisation's own servers. Daily off-site backups, continuous monitoring and response times written into the contract.",
      items: ["AWS, Google Cloud, Vercel", "Backups and restore tests", "99.5% SLA"],
    },
    inst: {
      title: "Systems for institutions",
      lead: "Library catalogues, application and voting platforms, invoicing and Vinti4 payments. We install, migrate the data and train the teams.",
      items: ["Koha (libraries)", "Applications and juries", "Vinti4 / SISP payments"],
    },
    arch: {
      title: "Typical architecture: website, admin panel and app talk to the same API, which keeps data in PostgreSQL and files in object storage.",
      site: ["Public website", "Next.js"], panel: ["Admin panel", "content management"], app: ["Mobile app", "Flutter"],
      api: ["API", "Spring Boot, REST"], db: ["PostgreSQL", "data"], files: ["S3 / Cloud Storage", "files and backups"],
      caption: "One API, many channels. A new app doesn't mean rewriting the back end.",
    },
    extraction: "A registration form in Portuguese. The model proposes the fields; a person confirms them before saving. “revisto_por” (reviewed by) stays empty until then.",
    ops: {
      availability: "Uptime, November", target: "target", days: "30 days: 29 without issues, 1 partially degraded",
      from: "1 Nov", to: "30 Nov",
      rows: [["Database backup", "today, 03:00"], ["SSL certificate", "valid until Feb 2027"], ["Full restore test", "14 Sep, 41 min"], ["Disk space", "62% used"]],
      caption: "The same panel every maintenance client sees in their client area.",
      value: "99.92%", targetValue: "99.5%",
    },
    catalog: { available: "Available, 2 copies", caption: "A MARC 21 record in a Koha catalogue: what the reader sees on top, what the librarian catalogues below." },
  },
};

function areasFor(l: Locale): Area[] {
  const c = copy[l];
  return [
    { id: "software", ...c.software, Panel: ArchitecturePanel },
    { id: "ia", ...c.ia, Panel: ExtractionPanel },
    { id: "cloud", ...c.cloud, Panel: OpsPanel },
    { id: "instituicoes", ...c.inst, Panel: CatalogPanel },
  ];
}

export function Services({ locale = "pt" }: { locale?: Locale }) {
  const areas = areasFor(locale);
  const [active, setActive] = useState(0);
  const base = useId();
  const area = areas[active];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : areas.length - 1)) % areas.length;
    setActive(next);
    document.getElementById(`${base}-tab-${next}`)?.focus();
  };

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <div role="tablist" aria-orientation="vertical" aria-label={copy[locale].areas} onKeyDown={onKey} className="flex flex-col">
        {areas.map((a, i) => {
          const selected = i === active;
          return (
            <button
              key={a.id}
              id={`${base}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${base}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group relative border-t border-line py-6 text-left last:border-b ${selected ? "" : "hover:bg-white/50"}`}
            >
              <span
                aria-hidden
                className={`absolute -top-px left-0 h-0.5 bg-brand transition-[width] duration-500 ${selected ? "w-full" : "w-0"}`}
              />
              <span className={`block font-display text-2xl font-semibold tracking-[-0.02em] transition-colors md:text-[1.9rem] ${selected ? "text-ink" : "text-ink-mute group-hover:text-ink-soft"}`}>
                {a.title}
              </span>
              <span className={`grid transition-[grid-template-rows] duration-300 ${selected ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <span className="overflow-hidden">
                  <span className="block max-w-lg pt-3 leading-relaxed text-ink-soft">{a.lead}</span>
                  <span className="flex flex-wrap gap-2 pt-4">
                    {a.items.map((it) => (
                      <span key={it} className="rounded-full bg-white px-3 py-1 text-sm text-ink-soft ring-1 ring-line">{it}</span>
                    ))}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        className="relative overflow-hidden rounded-[1.25rem] bg-night p-2 shadow-[0_40px_80px_-48px_rgba(13,34,54,0.8)] lg:sticky lg:top-24 lg:self-start"
      >
        <div key={area.id} className="animate-[panel-in_0.45s_ease-out] rounded-2xl bg-[#0e2236] p-6 md:p-8">
          <area.Panel l={locale} />
        </div>
      </div>
    </div>
  );
}

/* ---------------- painéis ---------------- */

function PanelCaption({ children }: { children: React.ReactNode }) {
  return <p className="mt-6 border-t border-night-line pt-4 text-sm text-sky">{children}</p>;
}

function ArchitecturePanel({ l }: { l: Locale }) {
  const c = copy[l].arch;
  const node = (x: number, y: number, w: number, label: string, sub: string, strong = false) => (
    <g>
      <rect x={x} y={y} width={w} height={52} rx={10} fill={strong ? "#1967ae" : "#0a1b2b"} stroke={strong ? "#1967ae" : "#1d3650"} />
      <text x={x + 14} y={y + 22} fill="#fff" fontSize="14" fontWeight="600" fontFamily="var(--font-sans)">{label}</text>
      <text x={x + 14} y={y + 40} fill="#83acd4" fontSize="12" fontFamily="var(--font-sans)">{sub}</text>
    </g>
  );
  return (
    <>
      <svg viewBox="0 0 520 300" className="w-full" role="img" aria-labelledby="arq-t">
        <title id="arq-t">{c.title}</title>
        <g fill="none" stroke="#83acd4" strokeWidth="1.5" className="animate-[dash_1.2s_linear_infinite]" strokeDasharray="4 6">
          <path d="M80 62 V112 H260 V140" />
          <path d="M260 62 V140" />
          <path d="M440 62 V112 H260 V140" />
          <path d="M200 192 V232 H120 V240" />
          <path d="M320 192 V232 H400 V240" />
        </g>
        {node(10, 10, 150, c.site[0], c.site[1])}
        {node(185, 10, 150, c.panel[0], c.panel[1])}
        {node(360, 10, 150, c.app[0], c.app[1])}
        {node(150, 140, 220, c.api[0], c.api[1], true)}
        {node(40, 240, 160, c.db[0], c.db[1])}
        {node(320, 240, 160, c.files[0], c.files[1])}
      </svg>
      <PanelCaption>{c.caption}</PanelCaption>
    </>
  );
}

function ExtractionPanel({ l }: { l: Locale }) {
  const mark = (c: string) => `rounded px-1 ${c}`;
  return (
    <>
      <div className="grid gap-3">
        <div className="rounded-xl bg-[#f5f7fa] p-5 text-[0.9rem] leading-7 text-ink shadow-inner">
          <p className="font-display text-base font-semibold">Ficha de inscrição — 8.ª edição</p>
          <p className="mt-2 text-ink-soft">
            Concorrente: <span className={mark("bg-mist")}>Agência Ilhéu, Lda</span>, com sede na Praia, NIF{" "}
            <span className={mark("bg-[#f8eed6]")}>123 456 789</span>. Responsável:{" "}
            <span className={mark("bg-[#e2f1ea]")}>Edna Maria</span>. Peça veiculada em televisão e redes sociais a partir de{" "}
            <span className={mark("bg-[#f8e3df]")}>3 de março</span>, categoria{" "}
            <span className={mark("bg-mist")}>Campanha integrada</span>.
          </p>
        </div>
        <pre className="overflow-x-auto rounded-xl bg-night p-5 font-mono text-[0.8rem] leading-6 text-[#d7e4f1]">
{`{
  "concorrente": "Agência Ilhéu, Lda",
  "nif": "123456789",
  "responsavel": "Edna Maria",
  "meios": ["televisão", "redes sociais"],
  "inicio": "2026-03-03",
  "categoria": "Campanha integrada",
  "revisto_por": null
}`}
        </pre>
      </div>
      <PanelCaption>{copy[l].extraction}</PanelCaption>
    </>
  );
}

function OpsPanel({ l }: { l: Locale }) {
  const c = copy[l].ops;
  // 30 dias: um com degradação parcial
  const days = Array.from({ length: 30 }, (_, i) => (i === 17 ? "warn" : "ok"));
  return (
    <>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-sky">{c.availability}</p>
          <p className="font-display text-5xl font-semibold tracking-[-0.03em] text-white">{c.value}</p>
        </div>
        <p className="text-right text-sm text-sky">{c.target}<br /><span className="text-white">{c.targetValue}</span></p>
      </div>
      <div className="mt-6 flex h-12 items-end gap-[3px]" role="img" aria-label={c.days}>
        {days.map((d, i) => (
          <span key={i} className={`flex-1 rounded-sm ${d === "ok" ? "h-full bg-[#2f8f6b]" : "h-2/3 bg-[#c98a1b]"}`} />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-sky"><span>{c.from}</span><span>{c.to}</span></div>
      <ul className="mt-6 divide-y divide-night-line text-sm">
        {c.rows.map(([k, v]) => (
          <li key={k} className="flex items-center justify-between gap-4 py-2.5">
            <span className="flex items-center gap-2.5 text-white">
              <span className="size-1.5 rounded-full bg-[#2f8f6b]" aria-hidden />
              {k}
            </span>
            <span className="text-sky">{v}</span>
          </li>
        ))}
      </ul>
      <PanelCaption>{c.caption}</PanelCaption>
    </>
  );
}

function CatalogPanel({ l }: { l: Locale }) {
  const fields: [string, string, string][] = [
    ["100", "$a", "Lopes, Baltasar, 1907-1989"],
    ["245", "$a", "Chiquinho : romance /"],
    ["260", "$a", "São Vicente : Claridade, 1947"],
    ["650", "$a", "Literatura cabo-verdiana"],
    ["852", "$h", "869.0(665.8)-31 LOP"],
  ];
  return (
    <>
      <div className="rounded-xl bg-[#f5f7fa] p-5 text-ink">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-xl font-semibold">Chiquinho</p>
            <p className="text-sm text-ink-soft">Baltasar Lopes, 1947</p>
          </div>
          <span className="rounded-full bg-ok-bg px-2.5 py-0.5 text-xs font-medium text-ok">{copy[l].catalog.available}</span>
        </div>
        <table className="mt-5 w-full font-mono text-[0.8rem]">
          <tbody>
            {fields.map(([tag, sub, val]) => (
              <tr key={tag} className="border-t border-line">
                <td className="w-12 py-1.5 text-brand">{tag}</td>
                <td className="w-8 py-1.5 text-ink-mute">{sub}</td>
                <td className="py-1.5">{val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PanelCaption>{copy[l].catalog.caption}</PanelCaption>
    </>
  );
}
