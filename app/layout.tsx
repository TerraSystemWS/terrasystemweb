import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { CommandPalette, type PaletteEntry } from "@/components/CommandPalette";
import { searchIndex } from "@/lib/arquivo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://terrasystem.cv"),
  title: { default: "TerraSystem — Engenharia de software em Cabo Verde", template: "%s · TerraSystem" },
  description:
    "Software à medida, inteligência artificial aplicada e infraestrutura cloud para instituições e empresas de Cabo Verde.",
  openGraph: { locale: "pt_PT", alternateLocale: ["en_US"], siteName: "TerraSystem", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f5f7fa" };

const pages: PaletteEntry[] = [
  { href: "/", title: "Início", section: "Site", locale: "pt" },
  { href: "/#servicos", title: "O que fazemos", section: "Site", locale: "pt" },
  { href: "/laboratorio", title: "Laboratório", section: "Site", locale: "pt" },
  { href: "/sobre", title: "Sobre a TerraSystem", section: "Site", locale: "pt" },
  { href: "/contacto", title: "Contacto", section: "Site", locale: "pt" },
  { href: "/pergunte", title: "Pergunte à TerraSystem", section: "Site", summary: "Assistente com Claude", locale: "pt" },
  { href: "/estado", title: "Estado dos sistemas", section: "Site", locale: "pt" },
  { href: "/portal/suporte", title: "Pedir suporte", section: "Site", summary: "Área de cliente", locale: "pt" },
  { href: "/en", title: "English version", section: "Site", locale: "pt" },
  { href: "/portal", title: "Área de cliente", section: "Site", summary: "Estado dos projetos e faturas", locale: "pt" },
  { href: "/privacidade", title: "Política de privacidade", section: "Site", locale: "pt" },
  { href: "/en", title: "Home", section: "Site", locale: "en" },
  { href: "/en#services", title: "What we do", section: "Site", locale: "en" },
  { href: "/en/lab", title: "Lab", section: "Site", locale: "en" },
  { href: "/en/about", title: "About TerraSystem", section: "Site", locale: "en" },
  { href: "/en/contact", title: "Contact", section: "Site", locale: "en" },
  { href: "/en/ask", title: "Ask TerraSystem", section: "Site", summary: "Assistant powered by Claude", locale: "en" },
  { href: "/en/status", title: "System status", section: "Site", locale: "en" },
  { href: "/portal", title: "Client area", section: "Site", summary: "Projects and invoices (in Portuguese)", locale: "en" },
  { href: "/", title: "Versão em português", section: "Site", locale: "en" },
  { href: "/en/privacy", title: "Privacy policy", section: "Site", locale: "en" },
  { href: "/arquivo", title: "Arquivo técnico", section: "Arquivo", summary: "Portfólio em formato de documentação" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const entries: PaletteEntry[] = [
    ...pages,
    ...searchIndex().map((e) => ({ ...e, section: e.section })),
  ];
  return (
    <html lang="pt" className={`${bricolage.variable} ${plex.variable} ${plexMono.variable}`}>
      <body className="min-h-dvh">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Saltar para o conteúdo
        </a>
        {children}
        <CommandPalette entries={entries} />
      </body>
    </html>
  );
}
