import type { Metadata } from "next";
import { ChatWidget } from "@/components/ChatWidget";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: { default: "TerraSystem — Software engineering in Cabo Verde", template: "%s · TerraSystem" },
  description: "Custom software, applied artificial intelligence and cloud infrastructure for institutions and companies in Cabo Verde.",
  openGraph: { locale: "en_US", alternateLocale: ["pt_PT"], siteName: "TerraSystem", type: "website" },
};

// O <html> é partilhado com o site em português (lang="pt"); o atributo lang neste
// invólucro marca todo o conteúdo como inglês para leitores de ecrã e motores de busca.
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <div lang="en">
      <SiteHeader locale="en" />
      <main id="conteudo">{children}</main>
      <SiteFooter locale="en" />
      <ChatWidget locale="en" />
    </div>
  );
}
