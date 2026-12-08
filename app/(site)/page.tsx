import Link from "next/link";
import { MilestoneBar, ProjectPill, nextMilestone } from "@/components/portal";
import { ClientLogos } from "@/components/ClientLogos";
import { Services } from "@/components/Services";
import { TerrainHero } from "@/components/TerrainHero";
import { date, escudos } from "@/lib/format";
import { mockInvoices, mockProjects } from "@/lib/mock";

const steps = [
  { title: "Proposta", text: "Levantamento, arquitetura, cronograma e investimento, com um código de projeto." },
  { title: "Adjudicação", text: "Normalmente 50% no início e 50% na entrega, ou por marcos." },
  { title: "Desenvolvimento", text: "Entregas parciais num ambiente de testes, atualizado a cada marco." },
  { title: "Revisão", text: "Testa e comenta; os prazos de revisão estão no cronograma." },
  { title: "Produção", text: "Domínio, certificados, backups e monitorização ativos antes do lançamento." },
  { title: "Manutenção", text: "Opcional, com contrato e níveis de serviço." },
];


export default function Home() {
  const preview = mockProjects[0];
  const next = nextMilestone(preview);
  const due = mockInvoices.find((i) => i.projectId === preview.id && i.status === "PENDING");

  return (
    <>
      {/* ---------- Hero: o relevo calculado ---------- */}
      <section className="relative isolate overflow-hidden border-b border-line">
        <div className="relative h-[min(46rem,88svh)] min-h-[34rem]">
          <TerrainHero />
          <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[84rem] flex-col justify-end px-5 pb-14 sm:px-8 md:justify-center md:pb-0">
            <div className="pointer-events-auto max-w-[34rem] rounded-2xl bg-paper/70 p-1 backdrop-blur-[1px] md:bg-transparent md:p-0 md:backdrop-blur-none">
              <h1 className="font-display text-display font-semibold text-ink">
                Software que aguenta o terreno.
              </h1>
              <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink-soft">
                A TerraSystem desenha, constrói e mantém os sistemas de que instituições e empresas de Cabo Verde
                dependem todos os dias — da biblioteca nacional a uma votação pública.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contacto" className="btn btn-primary">Pedir uma proposta</Link>
                <Link href="/portal" className="btn btn-ghost">Entrar na área de cliente</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Serviços ---------- */}
      <section id="servicos" className="mx-auto max-w-[84rem] scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] md:text-6xl">O que fazemos</h2>
          <p className="max-w-md text-ink-soft">
            Quatro áreas, uma equipa. O mesmo engenheiro que desenha a arquitetura acompanha o sistema em produção.
          </p>
        </div>
        <Services />
      </section>

      {/* ---------- Área de cliente ---------- */}
      <section className="bg-night text-mist">
        <div className="mx-auto grid max-w-[84rem] items-center gap-14 px-5 py-24 sm:px-8 md:py-28 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] text-white md:text-5xl">
              O seu projeto, sem ter de perguntar como vai.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed">
              Cada cliente tem uma área própria com o estado de cada projeto, os marcos concluídos e os que faltam,
              as entregas e as faturas. As faturas pagam-se ali mesmo, com cartão Vinti4.
            </p>
            <ul className="mt-8 space-y-3 text-[0.975rem]">
              <li className="flex gap-3"><Check /> Marcos com datas previstas e datas reais</li>
              <li className="flex gap-3"><Check /> Disponibilidade, backups e incidentes dos contratos de manutenção</li>
              <li className="flex gap-3"><Check /> Faturas, recibos e pagamento online</li>
            </ul>
            <Link href="/portal" className="btn mt-10 bg-white text-ink hover:bg-mist">Entrar na área de cliente</Link>
          </div>

          {/* pré-visualização construída com as mesmas peças do portal */}
          <div aria-label="Exemplo da área de cliente" role="img" className="rounded-2xl border border-night-line bg-[#0e2236] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-sky">{preview.code}</p>
                <p className="mt-1 font-display text-2xl font-semibold text-white">{preview.name}</p>
              </div>
              <ProjectPill status={preview.status} />
            </div>
            <div className="mt-7">
              <MilestoneBar milestones={preview.milestones} dark />
            </div>
            {next && (
              <div className="mt-7 rounded-xl border border-night-line p-4">
                <p className="text-sm text-sky">Próximo marco</p>
                <p className="mt-1 text-white">{next.title}</p>
                <p className="text-sm text-sky">Previsto para {date(next.due)}</p>
              </div>
            )}
            {due && (
              <div className="mt-3 flex items-center justify-between gap-4 rounded-xl bg-white p-4 text-ink">
                <div>
                  <p className="text-sm text-ink-mute">{due.number}</p>
                  <p className="font-medium">{escudos(due.amount)}</p>
                </div>
                <span className="btn btn-primary btn-sm">Pagar com Vinti4</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Método (é uma sequência: numerado) ---------- */}
      <section className="mx-auto max-w-[84rem] px-5 py-24 sm:px-8 md:py-32">
        <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] md:text-5xl">Da proposta à produção, sempre o mesmo caminho</h2>
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-brand pt-5">
              <span className="font-mono text-sm text-brand">{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Clientes ---------- */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-[84rem] px-5 py-16 sm:px-8">
          <h2 className="font-sans text-base font-medium text-ink-mute">Com quem já trabalhámos</h2>
          <ClientLogos />
        </div>
      </section>

      {/* ---------- Laboratório ---------- */}
      <section className="mx-auto grid max-w-[84rem] gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] md:text-5xl">Robótica, sistemas embebidos e controlo de voo</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            No laboratório testamos sistemas embebidos, rádio e controlo em protótipos reais. O que aprendemos com
            sensores e microcontroladores volta para o software que entregamos.
          </p>
          <Link href="/laboratorio" className="btn btn-ghost mt-8">Ver o laboratório</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <article className="rounded-2xl border border-line bg-white p-7">
            <RoverGlyph />
            <h3 className="mt-6 font-display text-xl font-semibold">VE.T.R.A</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
              Veículo de reconhecimento de seis rodas com suspensão rocker-bogie, o princípio dos rovers marcianos.
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-white p-7">
            <RotorGlyph />
            <h3 className="mt-6 font-display text-xl font-semibold">KAKU VPE-001</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
              Aeromodelo elétrico de voo vertical, com ligação de rádio e estação de terra próprias.
            </p>
          </article>
        </div>
      </section>

      {/* ---------- Contacto ---------- */}
      <section className="border-t border-line">
        <div className="mx-auto flex max-w-[84rem] flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] md:text-5xl">
            Tem um sistema para construir ou para pôr em ordem?
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/contacto" className="btn btn-primary">Pedir uma proposta</Link>
            <a href="mailto:comercial@terrasystem.cv" className="btn btn-ghost">comercial@terrasystem.cv</a>
          </div>
        </div>
      </section>
    </>
  );
}

function Check() {
  return (
    <svg aria-hidden className="mt-1 shrink-0 text-sky" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 8.5 3 3 7-7.5" /></svg>
  );
}

function RoverGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 160 70" className="h-16 w-auto text-brand" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <rect x="44" y="8" width="72" height="18" rx="3" />
      <path d="M60 26 40 44 M60 26 98 40 M98 40 84 54 M98 40 118 54 M40 44 22 54" />
      <circle cx="22" cy="58" r="9" /><circle cx="84" cy="58" r="9" /><circle cx="118" cy="58" r="9" />
      <path d="M100 8V2h10" />
    </svg>
  );
}

function RotorGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 160 70" className="h-16 w-auto text-brand" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <ellipse cx="80" cy="10" rx="54" ry="5" />
      <path d="M80 10v14" />
      <rect x="66" y="24" width="28" height="30" rx="5" />
      <path d="M66 54 56 66M94 54l10 12M50 66h60" />
      <path d="M104 34c8 0 14 4 18 10" strokeDasharray="3 4" />
    </svg>
  );
}
