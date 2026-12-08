import Link from "next/link";
import { routes, type Locale } from "@/lib/i18n";


export const aboutMeta = {
  pt: { title: "Sobre", description: "Quem é a TerraSystem e como trabalha." },
  en: { title: "About", description: "Who TerraSystem is and how it works." },
};

const t = {
  pt: {
    h1: "Uma empresa de engenharia, na Praia.",
    p1: "A TerraSystem — Soluções Informáticas, Lda desenvolve websites, aplicações móveis, sistemas dedicados e a infraestrutura onde correm. Trabalhamos sobretudo para instituições públicas, associações e empresas de Cabo Verde, e mantemos em produção os sistemas que construímos.",
    p2: "O nome junta as duas coisas de que somos feitos: a terra — um arquipélago vulcânico onde a rede falha e a energia custa — e o sistema, a engenharia que tem de funcionar apesar disso.",
    how: "Como decidimos",
    principles: [
      { title: "API primeiro", text: "O site, o painel e a app falam com a mesma API. Um novo canal não obriga a reescrever o backend." },
      { title: "O cliente publica sozinho", text: "Se um conteúdo muda mais do que uma vez por ano, tem um ecrã no painel para isso." },
      { title: "Nada escondido", text: "No fim do projeto recebe o código, as credenciais e a documentação. Pode mudar de fornecedor amanhã." },
      { title: "IA com revisão humana", text: "Usamos modelos de linguagem, incluindo o Claude, para acelerar a engenharia e nos produtos. Nada entra em produção sem uma pessoa o ler." },
    ],
    data: "Dados da empresa",
    rows: [["Firma", "TerraSystem — Soluções Informáticas, Sociedade Unipessoal, Lda"], ["NIF", "282670009"], ["Sede", "Fazenda, Rua Caixa Económica, Praia, Cabo Verde"]],
    mail: "Correio",
    cta: "Falar connosco",
  },
  en: {
    h1: "An engineering company, in Praia.",
    p1: "TerraSystem — Soluções Informáticas, Lda builds websites, mobile apps, dedicated systems and the infrastructure they run on. We work mostly for public institutions, associations and companies in Cabo Verde, and we keep the systems we build running in production.",
    p2: "The name joins the two things we are made of: the land (terra) — a volcanic archipelago where networks fail and energy is expensive — and the system, the engineering that has to work in spite of it.",
    how: "How we decide",
    principles: [
      { title: "API first", text: "The website, the admin panel and the app talk to the same API. A new channel doesn't mean rewriting the back end." },
      { title: "Clients publish on their own", text: "If a piece of content changes more than once a year, it gets a screen in the admin panel." },
      { title: "Nothing hidden", text: "At the end of the project you receive the code, the credentials and the documentation. You can switch suppliers tomorrow." },
      { title: "AI with human review", text: "We use language models, including Claude, to speed up engineering and inside products. Nothing reaches production without a person reading it." },
    ],
    data: "Company details",
    rows: [["Legal name", "TerraSystem — Soluções Informáticas, Sociedade Unipessoal, Lda"], ["Tax ID", "282670009"], ["Registered office", "Fazenda, Rua Caixa Económica, Praia, Cabo Verde"]],
    mail: "Email",
    cta: "Talk to us",
  },
};

export function AboutPage({ locale }: { locale: Locale }) {
  const s = t[locale];
  return (
    <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 md:py-28">
      <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">
        <div>
          <h1 className="font-display text-display font-semibold">{s.h1}</h1>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft lg:pt-4">
          <p>{s.p1}</p>
          <p>{s.p2}</p>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">{s.how}</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {s.principles.map((p) => (
            <div key={p.title} className="border-t border-line pt-5">
              <dt className="font-display text-xl font-semibold">{p.title}</dt>
              <dd className="mt-2 max-w-md leading-relaxed text-ink-soft">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-24 grid gap-10 rounded-2xl border border-line bg-white p-8 md:grid-cols-[1fr_1.4fr] md:p-12">
        <h2 className="font-display text-3xl font-semibold">{s.data}</h2>
        <dl className="grid grid-cols-[9rem_1fr] gap-x-6 gap-y-3 text-[0.975rem]">
          {s.rows.map(([k, v]) => [<dt key={k} className="text-ink-mute">{k}</dt>, <dd key={`${k}-v`}>{v}</dd>])}
          <dt className="text-ink-mute">{s.mail}</dt><dd><a href="mailto:terra.systemltd@gmail.com" className="text-brand hover:underline">terra.systemltd@gmail.com</a></dd>
        </dl>
      </section>

      <div className="mt-16">
        <Link href={routes[locale].contact} className="btn btn-primary">{s.cta}</Link>
      </div>
    </div>
  );
}
