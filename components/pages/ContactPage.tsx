import { ContactForm } from "@/components/contact/ContactForm";
import type { Locale } from "@/lib/i18n";

export const contactMeta = {
  pt: { title: "Contacto", description: "Peça uma proposta à TerraSystem." },
  en: { title: "Contact", description: "Ask TerraSystem for a proposal." },
};

const t = {
  pt: {
    h1: "Fale connosco",
    lead: "Conte-nos o que precisa. Respondemos em até dois dias úteis com perguntas ou uma primeira estimativa.",
    mail: "Correio",
    address: "Morada",
    addressValue: "Fazenda, Rua Caixa Económica, Praia",
  },
  en: {
    h1: "Talk to us",
    lead: "Tell us what you need. We reply within two working days with questions or a first estimate. We work in Portuguese and English.",
    mail: "Email",
    address: "Address",
    addressValue: "Fazenda, Rua Caixa Económica, Praia, Cabo Verde",
  },
};

export function ContactPage({ locale }: { locale: Locale }) {
  const s = t[locale];
  return (
    <div className="mx-auto grid max-w-[84rem] gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="font-display text-display font-semibold">{s.h1}</h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">{s.lead}</p>
        <dl className="mt-12 space-y-6">
          <div>
            <dt className="text-sm text-ink-mute">{s.mail}</dt>
            <dd className="mt-1 text-lg"><a href="mailto:comercial@terrasystem.cv" className="text-brand hover:underline">comercial@terrasystem.cv</a></dd>
          </div>
          <div>
            <dt className="text-sm text-ink-mute">{s.address}</dt>
            <dd className="mt-1 text-lg">{s.addressValue}</dd>
          </div>
        </dl>
      </div>
      <ContactForm locale={locale} />
    </div>
  );
}
