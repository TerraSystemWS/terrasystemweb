import Link from "next/link";
import { Assistant } from "@/components/Assistant";
import { routes, type Locale } from "@/lib/i18n";

const t = {
  pt: {
    title: "Pergunte à TerraSystem",
    lead: "Um assistente com Claude, o modelo de IA da Anthropic, que responde a partir da documentação dos nossos projetos: o que fizemos, com que tecnologia, como trabalhamos e quanto custa.",
    note: "As respostas são geradas automaticamente e podem ter erros. Não são uma proposta. Não escreva dados pessoais nem palavras-passe.",
    privacy: "Como tratamos as perguntas",
    human: "Prefere falar com uma pessoa?",
    contact: "Escreva-nos",
  },
  en: {
    title: "Ask TerraSystem",
    lead: "An assistant powered by Claude, Anthropic's AI model, that answers from the documentation of our projects: what we built, with which technology, how we work and what it costs.",
    note: "Answers are generated automatically and may contain mistakes. They are not a proposal. Do not write personal data or passwords.",
    privacy: "How we handle questions",
    human: "Rather talk to a person?",
    contact: "Write to us",
  },
};

export function AskPage({ locale }: { locale: Locale }) {
  const s = t[locale];
  const r = routes[locale];
  return (
    <div className="mx-auto grid max-w-[84rem] gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h1 className="font-display text-display font-semibold">{s.title}</h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">{s.lead}</p>
        <p className="mt-8 max-w-md border-l-2 border-mist pl-4 text-sm leading-relaxed text-ink-mute">
          {s.note} <Link href={r.privacy} className="text-brand hover:underline">{s.privacy}</Link>.
        </p>
        <p className="mt-10 text-ink-soft">
          {s.human} <Link href={r.contact} className="text-brand hover:underline">{s.contact}</Link>.
        </p>
      </div>
      <Assistant locale={locale} />
    </div>
  );
}
