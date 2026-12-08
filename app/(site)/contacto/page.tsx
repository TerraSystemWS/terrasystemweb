import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contacto", description: "Peça uma proposta à TerraSystem." };

export default function Contacto() {
  return (
    <div className="mx-auto grid max-w-[84rem] gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="font-display text-display font-semibold">Fale connosco</h1>
        <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
          Conte-nos o que precisa. Respondemos em até dois dias úteis com perguntas ou uma primeira estimativa.
        </p>
        <dl className="mt-12 space-y-6">
          <div>
            <dt className="text-sm text-ink-mute">Correio</dt>
            <dd className="mt-1 text-lg"><a href="mailto:comercial@terrasystem.cv" className="text-brand hover:underline">comercial@terrasystem.cv</a></dd>
          </div>
          <div>
            <dt className="text-sm text-ink-mute">Morada</dt>
            <dd className="mt-1 text-lg">Fazenda, Rua Caixa Económica, Praia</dd>
          </div>
        </dl>
      </div>
      <ContactForm />
    </div>
  );
}
