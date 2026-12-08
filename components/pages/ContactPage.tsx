import Link from "next/link";
import { Assistant } from "@/components/Assistant";
import { ContactForm } from "@/components/contact/ContactForm";
import { ASSISTANT_PROVIDER, PROVIDER_LABEL } from "@/lib/assistant";
import { routes, type Locale } from "@/lib/i18n";

export const contactMeta = {
  pt: { title: "Contacto", description: "Pergunte ao assistente da TerraSystem ou peça-nos uma proposta." },
  en: { title: "Contact", description: "Ask TerraSystem's assistant or request a proposal." },
};

const t = {
  pt: {
    title: "Pergunte à TerraSystem",
    lead: (model: string) => `Um assistente com ${model}, que responde a partir da documentação dos nossos projetos: o que fizemos, com que tecnologia, como trabalhamos e quanto custa.`,
    note: "As respostas são geradas automaticamente e podem ter erros. Não são uma proposta. Não escreva dados pessoais nem palavras-passe.",
    privacy: "Como tratamos as perguntas",
    human: "Prefere falar com uma pessoa?",
    toForm: "Escreva-nos",
    h2: "Fale connosco",
    formLead: "Conte-nos o que precisa. Respondemos em até dois dias úteis com perguntas ou uma primeira estimativa.",
    mail: "Correio",
    address: "Morada",
    addressValue: "Fazenda, Rua Caixa Económica, Praia",
  },
  en: {
    title: "Ask TerraSystem",
    lead: (model: string) => `An assistant powered by ${model}, that answers from the documentation of our projects: what we built, with which technology, how we work and what it costs.`,
    note: "Answers are generated automatically and may contain mistakes. They are not a proposal. Do not write personal data or passwords.",
    privacy: "How we handle questions",
    human: "Rather talk to a person?",
    toForm: "Write to us",
    h2: "Talk to us",
    formLead: "Tell us what you need. We reply within two working days with questions or a first estimate. We work in Portuguese and English.",
    mail: "Email",
    address: "Address",
    addressValue: "Fazenda, Rua Caixa Económica, Praia, Cabo Verde",
  },
};

export function ContactPage({ locale }: { locale: Locale }) {
  const s = t[locale];
  const r = routes[locale];
  return (
    <>
      <section className="mx-auto grid max-w-[84rem] gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h1 className="font-display text-display font-semibold">{s.title}</h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">{s.lead(PROVIDER_LABEL[ASSISTANT_PROVIDER][locale])}</p>
          <p className="mt-8 max-w-md border-l-2 border-mist pl-4 text-sm leading-relaxed text-ink-mute">
            {s.note} <Link href={r.privacy} className="text-brand hover:underline">{s.privacy}</Link>.
          </p>
          <div className="mt-12">
            <p className="text-lg text-ink">{s.human}</p>
            <a href="#escreva" className="group mt-3 inline-flex items-center gap-3 text-brand">
              <span className="font-medium group-hover:underline">{s.toForm}</span>
              <span aria-hidden className="grid size-10 place-items-center rounded-full border border-mist bg-white transition-transform group-hover:translate-y-1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></svg>
              </span>
            </a>
          </div>
        </div>
        <Assistant locale={locale} />
      </section>

      <section id="escreva" aria-labelledby="escreva-t" className="scroll-mt-20 border-t border-line">
        <div className="mx-auto grid max-w-[84rem] gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 id="escreva-t" className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">{s.h2}</h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">{s.formLead}</p>
            <dl className="mt-12 space-y-6">
              <div>
                <dt className="text-sm text-ink-mute">{s.mail}</dt>
                <dd className="mt-1 text-lg"><a href="mailto:terra.systemltd@gmail.com" className="text-brand hover:underline">terra.systemltd@gmail.com</a></dd>
              </div>
              <div>
                <dt className="text-sm text-ink-mute">{s.address}</dt>
                <dd className="mt-1 text-lg">{s.addressValue}</dd>
              </div>
            </dl>
          </div>
          <ContactForm locale={locale} />
        </div>
      </section>
    </>
  );
}
