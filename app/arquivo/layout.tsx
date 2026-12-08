import type { Metadata } from "next";
import Link from "next/link";
import { Sidebar, type SidebarGroup } from "@/components/arquivo/Sidebar";
import { Logo, SearchButton } from "@/components/Logo";
import { SECTIONS, listDocs } from "@/lib/arquivo";

// Discreto: fora do menu, fora dos motores de pesquisa.
export const metadata: Metadata = {
  title: { default: "Arquivo técnico", template: "%s · Arquivo TerraSystem" },
  robots: { index: false, follow: false },
};

export default function ArquivoLayout({ children }: { children: React.ReactNode }) {
  const docs = listDocs();
  const groups: SidebarGroup[] = SECTIONS.map((s) => ({
    id: s.id,
    title: s.title,
    docs: docs.filter((d) => d.section === s.id).map((d) => ({ slug: d.slug, title: d.title, status: d.status })),
  })).filter((g) => g.docs.length);

  return (
    <div className="min-h-dvh bg-paper">
      <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-5 sm:px-8">
          <Logo suffix="Arquivo" href="/arquivo" />
          <div className="flex items-center gap-3">
            <SearchButton />
            <Link href="/" className="hidden text-sm text-ink-mute hover:text-ink sm:inline">terrasystem.cv</Link>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[90rem] gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12 lg:py-12">
        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:self-start lg:overflow-y-auto lg:pb-8">
          <Sidebar groups={groups} />
        </aside>
        <main id="conteudo" className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
