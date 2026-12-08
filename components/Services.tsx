"use client";

import { useId, useState } from "react";

// "O que fazemos": quatro áreas em separadores; cada uma mostra um exemplo concreto
// do trabalho (um diagrama, uma extração, um painel, um registo) em vez de ícones.

type Area = { id: string; title: string; lead: string; items: string[]; Panel: () => React.ReactElement };

const areas: Area[] = [
  {
    id: "software",
    title: "Software à medida",
    lead: "Sites, painéis de gestão e APIs desenhados para o modo como a sua instituição trabalha. A equipa publica sozinha; o código e a documentação ficam consigo.",
    items: ["Next.js e React", "Spring Boot e PostgreSQL", "Apps Android e iOS em Flutter"],
    Panel: ArchitecturePanel,
  },
  {
    id: "ia",
    title: "Inteligência artificial aplicada",
    lead: "Modelos de linguagem onde poupam horas de trabalho repetitivo: pesquisa que entende o que se procura, classificação de documentos e extração de dados de fichas. Sempre com revisão humana.",
    items: ["Pesquisa semântica", "Classificação e extração", "Assistentes internos com Claude"],
    Panel: ExtractionPanel,
  },
  {
    id: "cloud",
    title: "Cloud e operações",
    lead: "Alojamento em AWS, Google Cloud, Vercel ou nos servidores da instituição. Backups diários fora do servidor, monitorização contínua e tempos de resposta escritos em contrato.",
    items: ["AWS, Google Cloud, Vercel", "Backups e testes de recuperação", "SLA de 99,5%"],
    Panel: OpsPanel,
  },
  {
    id: "instituicoes",
    title: "Sistemas para instituições",
    lead: "Catálogos de bibliotecas, plataformas de candidaturas e votação, faturação e pagamentos com Vinti4. Instalamos, migramos os dados e formamos as equipas.",
    items: ["Koha (bibliotecas)", "Candidaturas e júris", "Pagamentos Vinti4 / SISP"],
    Panel: CatalogPanel,
  },
];

export function Services() {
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
      <div role="tablist" aria-orientation="vertical" aria-label="Áreas" onKeyDown={onKey} className="flex flex-col">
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
          <area.Panel />
        </div>
      </div>
    </div>
  );
}

/* ---------------- painéis ---------------- */

function PanelCaption({ children }: { children: React.ReactNode }) {
  return <p className="mt-6 border-t border-night-line pt-4 text-sm text-sky">{children}</p>;
}

function ArchitecturePanel() {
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
        <title id="arq-t">Arquitetura típica: site, painel e app falam com a mesma API, que guarda os dados em PostgreSQL e os ficheiros em armazenamento de objetos.</title>
        <g fill="none" stroke="#83acd4" strokeWidth="1.5" className="animate-[dash_1.2s_linear_infinite]" strokeDasharray="4 6">
          <path d="M80 62 V112 H260 V140" />
          <path d="M260 62 V140" />
          <path d="M440 62 V112 H260 V140" />
          <path d="M200 192 V232 H120 V240" />
          <path d="M320 192 V232 H400 V240" />
        </g>
        {node(10, 10, 150, "Site público", "Next.js")}
        {node(185, 10, 150, "Painel", "gestão de conteúdos")}
        {node(360, 10, 150, "App móvel", "Flutter")}
        {node(150, 140, 220, "API", "Spring Boot, REST", true)}
        {node(40, 240, 160, "PostgreSQL", "dados")}
        {node(320, 240, 160, "S3 / Cloud Storage", "ficheiros e backups")}
      </svg>
      <PanelCaption>Uma API, vários canais. Uma app nova não obriga a reescrever o backend.</PanelCaption>
    </>
  );
}

function ExtractionPanel() {
  const mark = (c: string) => `rounded px-1 ${c}`;
  return (
    <>
      <div className="grid gap-3">
        <div className="rounded-xl bg-[#f5f7fa] p-5 text-[0.9rem] leading-7 text-ink shadow-inner">
          <p className="font-display text-base font-semibold">Ficha de inscrição — 8.ª edição</p>
          <p className="mt-2 text-ink-soft">
            Concorrente: <span className={mark("bg-mist")}>Agência Ilhéu, Lda</span>, com sede na Praia, NIF{" "}
            <span className={mark("bg-[#f8eed6]")}>123 456 789</span>. Responsável:{" "}
            <span className={mark("bg-[#e2f1ea]")}>Joana Tavares</span>. Peça veiculada em televisão e redes sociais a partir de{" "}
            <span className={mark("bg-[#f8e3df]")}>3 de março</span>, categoria{" "}
            <span className={mark("bg-mist")}>Campanha integrada</span>.
          </p>
        </div>
        <pre className="overflow-x-auto rounded-xl bg-night p-5 font-mono text-[0.8rem] leading-6 text-[#d7e4f1]">
{`{
  "concorrente": "Agência Ilhéu, Lda",
  "nif": "123456789",
  "responsavel": "Joana Tavares",
  "meios": ["televisão", "redes sociais"],
  "inicio": "2026-03-03",
  "categoria": "Campanha integrada",
  "revisto_por": null
}`}
        </pre>
      </div>
      <PanelCaption>O modelo propõe os campos; uma pessoa confirma antes de gravar. O campo “revisto_por” fica vazio até lá.</PanelCaption>
    </>
  );
}

function OpsPanel() {
  // 30 dias: um com degradação parcial
  const days = Array.from({ length: 30 }, (_, i) => (i === 17 ? "warn" : "ok"));
  return (
    <>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-sky">Disponibilidade, novembro</p>
          <p className="font-display text-5xl font-semibold tracking-[-0.03em] text-white">99,92%</p>
        </div>
        <p className="text-right text-sm text-sky">objetivo<br /><span className="text-white">99,5%</span></p>
      </div>
      <div className="mt-6 flex h-12 items-end gap-[3px]" role="img" aria-label="30 dias: 29 sem falhas, 1 com degradação parcial">
        {days.map((d, i) => (
          <span key={i} className={`flex-1 rounded-sm ${d === "ok" ? "h-full bg-[#2f8f6b]" : "h-2/3 bg-[#c98a1b]"}`} />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-xs text-sky"><span>1 nov</span><span>30 nov</span></div>
      <ul className="mt-6 divide-y divide-night-line text-sm">
        {[
          ["Backup da base de dados", "hoje, 03:00", true],
          ["Certificado SSL", "válido até fev 2027", true],
          ["Teste de recuperação completo", "14 set, 41 min", true],
          ["Espaço em disco", "62% ocupado", true],
        ].map(([k, v]) => (
          <li key={k as string} className="flex items-center justify-between gap-4 py-2.5">
            <span className="flex items-center gap-2.5 text-white">
              <span className="size-1.5 rounded-full bg-[#2f8f6b]" aria-hidden />
              {k}
            </span>
            <span className="text-sky">{v}</span>
          </li>
        ))}
      </ul>
      <PanelCaption>O mesmo painel que cada cliente de manutenção vê na sua área.</PanelCaption>
    </>
  );
}

function CatalogPanel() {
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
          <span className="rounded-full bg-ok-bg px-2.5 py-0.5 text-xs font-medium text-ok">Disponível, 2 exemplares</span>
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
      <PanelCaption>Um registo MARC 21 num catálogo Koha: o que o leitor vê em cima, o que o bibliotecário cataloga em baixo.</PanelCaption>
    </>
  );
}
