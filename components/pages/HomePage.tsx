import Link from "next/link";
import { MilestoneBar, ProjectPill, nextMilestone } from "@/components/portal";
import { ClientLogos } from "@/components/ClientLogos";
import { Services } from "@/components/Services";
import { TerrainHero } from "@/components/TerrainHero";
import { date, escudos } from "@/lib/format";
import { mockInvoices, mockProjects } from "@/lib/mock";
import { routes, type Locale } from "@/lib/i18n";
import { OrgJsonLd } from "@/components/OrgJsonLd";

const t = {
  pt: {
    h1: "Software que aguenta o terreno.",
    lead: "A TerraSystem desenha, constrói e mantém os sistemas de que instituições e empresas de Cabo Verde dependem todos os dias — da biblioteca nacional a uma votação pública.",
    propose: "Pedir uma proposta",
    enter: "Entrar na área de cliente",
    servicesTitle: "O que fazemos",
    servicesLead: "Quatro áreas, uma equipa. O mesmo engenheiro que desenha a arquitetura acompanha o sistema em produção.",
    clientTitle: "O seu projeto, sem ter de perguntar como vai.",
    clientLead: "Cada cliente tem uma área própria com o estado de cada projeto, os marcos concluídos e os que faltam, as entregas, os pedidos de suporte, os documentos e as faturas. As faturas pagam-se ali mesmo, com cartão Vinti4.",
    clientPoints: ["Marcos com datas previstas e datas reais", "Pedidos de suporte com os tempos do contrato", "Contratos, atas e relatórios sempre à mão", "Faturas, recibos e pagamento online"],
    previewLabel: "Exemplo da área de cliente",
    next: "Próximo marco",
    dueOn: "Previsto para",
    pay: "Pagar com Vinti4",
    methodTitle: "Da proposta à produção, sempre o mesmo caminho",
    steps: [
      { title: "Proposta", text: "Levantamento, arquitetura, cronograma e investimento, com um código de projeto." },
      { title: "Adjudicação", text: "Normalmente 50% no início e 50% na entrega, ou por marcos." },
      { title: "Desenvolvimento", text: "Entregas parciais num ambiente de testes, atualizado a cada marco." },
      { title: "Revisão", text: "Testa e comenta; os prazos de revisão estão no cronograma." },
      { title: "Produção", text: "Domínio, certificados, backups e monitorização ativos antes do lançamento." },
      { title: "Manutenção", text: "Opcional, com contrato e níveis de serviço." },
    ],
    clients: "Com quem já trabalhámos",
    labTitle: "Robótica, sistemas embebidos e controlo de voo",
    labLead: "No laboratório testamos sistemas embebidos, rádio e controlo em protótipos reais. O que aprendemos com sensores e microcontroladores volta para o software que entregamos.",
    labCta: "Ver o laboratório",
    vetra: "Veículo de reconhecimento de seis rodas com suspensão rocker-bogie, o princípio dos rovers marcianos.",
    kaku: "Aeromodelo elétrico de voo vertical, com ligação de rádio e estação de terra próprias.",
    ctaTitle: "Tem um sistema para construir ou para pôr em ordem?",
    askLine: "Ou faça já uma pergunta ao nosso",
    askLink: "assistente",
  },
  en: {
    h1: "Software built for the terrain.",
    lead: "TerraSystem designs, builds and runs the systems that institutions and companies in Cabo Verde rely on every day — from the national library to a public vote.",
    propose: "Request a proposal",
    enter: "Sign in to the client area",
    servicesTitle: "What we do",
    servicesLead: "Four areas, one team. The engineer who designs the architecture stays with the system in production.",
    clientTitle: "Your project, without having to ask how it's going.",
    clientLead: "Every client has their own area with the status of each project, the milestones done and to come, deliverables, support requests, documents and invoices. Invoices are paid right there with a Vinti4 card.",
    clientPoints: ["Milestones with planned and actual dates", "Support requests with the contract's response times", "Contracts, minutes and reports always at hand", "Invoices, receipts and online payment"],
    previewLabel: "Client area example (in Portuguese)",
    next: "Next milestone",
    dueOn: "Due",
    pay: "Pay with Vinti4",
    methodTitle: "From proposal to production, always the same path",
    steps: [
      { title: "Proposal", text: "Requirements, architecture, schedule and budget, with a project code." },
      { title: "Award", text: "Usually 50% at the start and 50% on delivery, or by milestone." },
      { title: "Development", text: "Partial deliveries in a test environment, updated at every milestone." },
      { title: "Review", text: "You test and comment; review deadlines are in the schedule." },
      { title: "Production", text: "Domain, certificates, backups and monitoring in place before launch." },
      { title: "Maintenance", text: "Optional, with a contract and service levels." },
    ],
    clients: "Who we've worked with",
    labTitle: "Robotics, embedded systems and flight control",
    labLead: "In the lab we test embedded systems, radio and control on real prototypes. What we learn from sensors and microcontrollers goes back into the software we deliver.",
    labCta: "See the lab",
    vetra: "Six-wheel reconnaissance vehicle with rocker-bogie suspension, the principle behind Mars rovers.",
    kaku: "Electric vertical-flight model aircraft with its own radio link and ground station.",
    ctaTitle: "Got a system to build, or one to put in order?",
    askLine: "Or ask our",
    askLink: "assistant",
  },
};

export function HomePage({ locale }: { locale: Locale }) {
  const s = t[locale];
  const r = routes[locale];
  const preview = mockProjects[0];
  const next = nextMilestone(preview);
  const due = mockInvoices.find((i) => i.projectId === preview.id && i.status === "PENDING");

  return (
    <>
      <OrgJsonLd locale={locale} />
      {/* ---------- Hero: o relevo calculado ---------- */}
      <section className="relative isolate overflow-hidden border-b border-line">
        <div className="relative h-[min(46rem,88svh)] min-h-[34rem]">
          <TerrainHero locale={locale} />
          <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[84rem] flex-col justify-end px-5 pb-14 sm:px-8 md:justify-center md:pb-0">
            <div className="pointer-events-auto max-w-[34rem] rounded-2xl bg-paper/70 p-1 backdrop-blur-[1px] md:bg-transparent md:p-0 md:backdrop-blur-none">
              <h1 className="font-display text-display font-semibold text-ink">
                {s.h1}
              </h1>
              <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink-soft">
                {s.lead}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={r.contact} className="btn btn-primary">{s.propose}</Link>
                <Link href="/portal" className="btn btn-ghost">{s.enter}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Serviços ---------- */}
      <section id={locale === "pt" ? "servicos" : "services"} className="mx-auto max-w-[84rem] scroll-mt-20 px-5 py-24 sm:px-8 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-4xl font-semibold leading-[1.05] md:text-6xl">{s.servicesTitle}</h2>
          <p className="max-w-md text-ink-soft">
            {s.servicesLead}
          </p>
        </div>
        <Services locale={locale} />
      </section>

      {/* ---------- Área de cliente ---------- */}
      <section className="bg-night text-mist">
        <div className="mx-auto grid max-w-[84rem] items-center gap-14 px-5 py-24 sm:px-8 md:py-28 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-semibold leading-[1.05] text-white md:text-5xl">
              {s.clientTitle}
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed">
              {s.clientLead}
            </p>
            <ul className="mt-8 space-y-3 text-[0.975rem]">
              {s.clientPoints.map((x) => <li key={x} className="flex gap-3"><Check /> {x}</li>)}
            </ul>
            <Link href="/portal" className="btn mt-10 bg-white text-ink hover:bg-mist">{s.enter}</Link>
          </div>

          {/* pré-visualização construída com as mesmas peças do portal */}
          <div aria-label={s.previewLabel} role="img" className="rounded-2xl border border-night-line bg-[#0e2236] p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] md:p-8">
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
                <p className="text-sm text-sky">{s.next}</p>
                <p className="mt-1 text-white">{next.title}</p>
                <p className="text-sm text-sky">{s.dueOn} {date(next.due)}</p>
              </div>
            )}
            {due && (
              <div className="mt-3 flex items-center justify-between gap-4 rounded-xl bg-white p-4 text-ink">
                <div>
                  <p className="text-sm text-ink-mute">{due.number}</p>
                  <p className="font-medium">{escudos(due.amount)}</p>
                </div>
                <span className="btn btn-primary btn-sm">{s.pay}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- Método (é uma sequência: numerado) ---------- */}
      <section className="mx-auto max-w-[84rem] px-5 py-24 sm:px-8 md:py-32">
        <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] md:text-5xl">{s.methodTitle}</h2>
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {s.steps.map((st, i) => (
            <li key={st.title} className="border-t-2 border-brand pt-5">
              <span className="font-mono text-sm text-brand">{i + 1}</span>
              <h3 className="mt-2 font-display text-lg font-semibold">{st.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Clientes ---------- */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-[84rem] px-5 py-16 sm:px-8">
          <h2 className="font-sans text-base font-medium text-ink-mute">{s.clients}</h2>
          <ClientLogos locale={locale} />
        </div>
      </section>

      {/* ---------- Laboratório ---------- */}
      <section className="mx-auto grid max-w-[84rem] gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-display text-4xl font-semibold leading-[1.05] md:text-5xl">{s.labTitle}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            {s.labLead}
          </p>
          <Link href={r.lab} className="btn btn-ghost mt-8">{s.labCta}</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <article className="rounded-2xl border border-line bg-white p-7">
            <RoverGlyph />
            <h3 className="mt-6 font-display text-xl font-semibold">VE.T.R.A</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
              {s.vetra}
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-white p-7">
            <RotorGlyph />
            <h3 className="mt-6 font-display text-xl font-semibold">KAKU VPE-001</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
              {s.kaku}
            </p>
          </article>
        </div>
      </section>

      {/* ---------- Contacto ---------- */}
      <section className="border-t border-line">
        <div className="mx-auto flex max-w-[84rem] flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.05] md:text-5xl">
            {s.ctaTitle}
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href={r.contact} className="btn btn-primary">{s.propose}</Link>
            <a href="mailto:comercial@terrasystem.cv" className="btn btn-ghost">comercial@terrasystem.cv</a>
          </div>
        </div>
        <div className="mx-auto max-w-[84rem] px-5 pb-16 sm:px-8">
          <p className="text-ink-soft">{s.askLine} <Link href={r.contact} className="text-brand hover:underline">{s.askLink}</Link>.</p>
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
