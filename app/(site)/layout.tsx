import { ChatWidget } from "@/components/ChatWidget";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader locale="pt" />
      <main id="conteudo">{children}</main>
      <SiteFooter locale="pt" />
      <ChatWidget locale="pt" />
    </>
  );
}
