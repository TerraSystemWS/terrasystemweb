import Link from "next/link";
import { documentHref, getDocuments, getProjects } from "@/lib/api";
import { date, documentKind, fileSize } from "@/lib/format";
import type { DocumentKind } from "@/lib/types";

export const metadata = { title: "Documentos" };

type Props = { searchParams: Promise<{ tipo?: string }> };

export default async function Documentos({ searchParams }: Props) {
  const { tipo } = await searchParams;
  const [docs, projects] = await Promise.all([getDocuments(), getProjects()]);
  const kinds = [...new Set(docs.map((d) => d.kind))];
  const active = kinds.includes(tipo as DocumentKind) ? (tipo as DocumentKind) : undefined;
  const shown = active ? docs.filter((d) => d.kind === active) : docs;
  const groups = projects
    .map((p) => ({ project: p, docs: shown.filter((d) => d.projectId === p.id) }))
    .filter((g) => g.docs.length);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-4xl font-semibold">Documentos</h1>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Propostas, contratos, atas de entrega, relatórios e manuais de cada projeto, sempre na última versão.
        </p>
      </div>

      <nav aria-label="Filtrar por tipo" className="flex flex-wrap gap-2">
        <Chip href="/portal/documentos" active={!active}>Todos ({docs.length})</Chip>
        {kinds.map((k) => (
          <Chip key={k} href={`/portal/documentos?tipo=${k}`} active={active === k}>
            {documentKind[k]} ({docs.filter((d) => d.kind === k).length})
          </Chip>
        ))}
      </nav>

      {groups.map(({ project, docs }) => (
        <section key={project.id} aria-labelledby={`p-${project.id}`}>
          <div className="flex items-baseline justify-between gap-4">
            <h2 id={`p-${project.id}`} className="font-display text-xl font-semibold">
              <span className="text-ink-mute">{project.code}</span> {project.name}
            </h2>
            <Link href={`/portal/projetos/${project.id}`} className="text-sm text-brand hover:underline">Ver projeto</Link>
          </div>
          <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white">
            {docs.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div className="flex min-w-0 items-center gap-4">
                  <span aria-hidden className="grid h-11 w-9 shrink-0 place-items-center rounded-md border border-line bg-paper font-mono text-[0.6rem] font-medium text-brand-deep">
                    {d.format}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium">{d.title}</p>
                    <p className="text-sm text-ink-mute">
                      {documentKind[d.kind]}, {date(d.date)}, {fileSize(d.sizeKb)}
                      {d.signed && <span className="ml-2 rounded-full bg-ok-bg px-2 py-0.5 text-xs font-medium text-ok">Assinado</span>}
                    </p>
                  </div>
                </div>
                <a href={documentHref(d)} className="btn btn-ghost btn-sm" download>
                  Descarregar<span className="sr-only"> {d.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!groups.length && <p className="text-ink-soft">Não há documentos deste tipo.</p>}
    </div>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href as never}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-3 py-1.5 text-sm ${active ? "bg-ink text-white" : "bg-white text-ink-soft ring-1 ring-line hover:text-ink"}`}
    >
      {children}
    </Link>
  );
}
