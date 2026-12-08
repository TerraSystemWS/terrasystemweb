import { SITE_URL, type Locale } from "@/lib/i18n";

// Dados estruturados (schema.org) para o Google mostrar a empresa corretamente.
export function OrgJsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "TerraSystem",
    legalName: "TerraSystem — Soluções Informáticas, Sociedade Unipessoal, Lda",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    email: "terra.systemltd@gmail.com",
    taxID: "282670009",
    description:
      locale === "pt"
        ? "Software à medida, inteligência artificial aplicada e infraestrutura cloud para instituições e empresas de Cabo Verde."
        : "Custom software, applied artificial intelligence and cloud infrastructure for institutions and companies in Cabo Verde.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Fazenda, Rua Caixa Económica",
      addressLocality: "Praia",
      addressCountry: "CV",
    },
    areaServed: { "@type": "Country", name: "Cabo Verde" },
    knowsLanguage: ["pt", "en"],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
