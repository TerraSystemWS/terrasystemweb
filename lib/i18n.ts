// Duas línguas no site público: português (sem prefixo) e inglês (/en).
// O portal, o arquivo e o login ficam só em português.
// Os textos de cada página vivem junto da página, num objeto { pt, en };
// aqui ficam as rotas e os textos partilhados (cabeçalho, rodapé).

export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const SITE_URL = "https://terrasystem.cv";

export const routes = {
  pt: {
    home: "/",
    services: "/#servicos",
    lab: "/laboratorio",
    about: "/sobre",
    contact: "/contacto",
    ask: "/pergunte",
    status: "/estado",
    privacy: "/privacidade",
    terms: "/termos",
  },
  en: {
    home: "/en",
    services: "/en#services",
    lab: "/en/lab",
    about: "/en/about",
    contact: "/en/contact",
    ask: "/en/ask",
    status: "/en/status",
    privacy: "/en/privacy",
    terms: "/en/terms",
  },
} as const;

export type PageKey = keyof (typeof routes)["pt"];

// Mesma página na outra língua, para o seletor de língua e para o hreflang.
export function alternates(page: PageKey) {
  return {
    canonical: routes.pt[page],
    languages: { "pt-CV": routes.pt[page], en: routes.en[page] },
  };
}

export function alternatesEn(page: PageKey) {
  return {
    canonical: routes.en[page],
    languages: { "pt-CV": routes.pt[page], en: routes.en[page] },
  };
}

export const chrome = {
  pt: {
    nav: { services: "Serviços", lab: "Laboratório", ask: "Pergunte", about: "Sobre", contact: "Contacto" },
    navLabel: "Principal",
    navLabelMobile: "Principal (móvel)",
    clientArea: "Área de cliente",
    switchTo: { label: "English", title: "Read this page in English" },
    footer: {
      blurb: "Software, inteligência artificial e infraestrutura para instituições e empresas de Cabo Verde.",
      company: "Empresa",
      clients: "Clientes",
      infra: "Infraestrutura",
      payInvoice: "Pagar uma fatura",
      support: "Pedir suporte",
      status: "Estado dos sistemas",
      privacy: "Privacidade",
      terms: "Termos de uso",
      legal: "TerraSystem — Soluções Informáticas, Lda. NIF 282670009.",
    },
  },
  en: {
    nav: { services: "Services", lab: "Lab", ask: "Ask us", about: "About", contact: "Contact" },
    navLabel: "Main",
    navLabelMobile: "Main (mobile)",
    clientArea: "Client area",
    switchTo: { label: "Português", title: "Ler esta página em português" },
    footer: {
      blurb: "Software, artificial intelligence and infrastructure for institutions and companies in Cabo Verde.",
      company: "Company",
      clients: "Clients",
      infra: "Infrastructure",
      payInvoice: "Pay an invoice",
      support: "Request support",
      status: "System status",
      privacy: "Privacy",
      terms: "Terms of use",
      legal: "TerraSystem — Soluções Informáticas, Lda. Tax ID 282670009.",
    },
  },
} as const;
