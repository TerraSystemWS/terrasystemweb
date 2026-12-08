import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyCode } from "@/components/arquivo/CopyCode";
import { Toc } from "@/components/arquivo/Toc";
import { SECTIONS, getDoc, listDocs, neighbours } from "@/lib/arquivo";
import { date } from "@/lib/format";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return listDocs().map((d) => ({ slug: d.slug.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getDoc((await params).slug.join("/"));
  return doc ? { title: doc.title, description: doc.summary } : {};
}

export default async function DocPage({ params }: Props) {
  const slug = (await params).slug.join("/");
  const doc = getDoc(slug);
  if (!doc) notFound();
  const section = SECTIONS.find((s) => s.id === doc.section)!;
  const { prev, next } = neighbours(slug);
  const facts = [
    ["Cliente", doc.client],
    ["Período", doc.year],
    ["Estado", doc.status],
    ["Endereço", doc.url],
  ].filter((f): f is [string, string] => !!f[1]);

  return (
    <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_13rem]">
      <article className="min-w-0">
        <nav aria-label="Localização" className="text-sm text-ink-mute">
          <Link href="/arquivo" className="hover:text-ink">Arquivo</Link>
          <span aria-hidden className="mx-2">/</span>
          <span>{section.title}</span>
        </nav>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] md:text-5xl">{doc.title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{doc.summary}</p>

        {(facts.length > 0 || doc.stack.length > 0) && (
          <div className="mt-8 max-w-[44rem] rounded-2xl border border-line bg-white">
            {facts.length > 0 && (
              <dl className="grid gap-px bg-line sm:grid-cols-2">
                {facts.map(([k, v]) => (
                  <div key={k} className="bg-white px-5 py-3.5">
                    <dt className="text-sm text-ink-mute">{k}</dt>
                    <dd className="mt-0.5 font-medium">
                      {k === "Endereço" ? (
                        <a href={v} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">{v.replace(/^https?:\/\/(www\.)?/, "")}</a>
                      ) : v}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            {doc.stack.length > 0 && (
              <div className={`flex flex-wrap gap-2 px-5 py-4 ${facts.length ? "border-t border-line" : ""}`}>
                <span className="sr-only">Tecnologias:</span>
                {doc.stack.map((t) => (
                  <span key={t} className="rounded-full bg-paper-deep px-2.5 py-0.5 text-sm text-ink-soft">{t}</span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Conteúdo dos nossos próprios ficheiros markdown (content/arquivo), não de utilizadores. */}
        <div className="prose-doc mt-10" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <CopyCode />

        {doc.updated && <p className="mt-14 text-sm text-ink-mute">Atualizado a {date(doc.updated)}</p>}

        <nav aria-label="Páginas vizinhas" className="mt-8 grid max-w-[44rem] gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {prev ? (
            <Link href={`/arquivo/${prev.slug}` as never} className="rounded-xl border border-line bg-white p-4 hover:border-sky">
              <span className="text-sm text-ink-mute">Anterior</span>
              <span className="mt-0.5 block font-medium">{prev.title}</span>
            </Link>
          ) : <span />}
          {next && (
            <Link href={`/arquivo/${next.slug}` as never} className="rounded-xl border border-line bg-white p-4 text-right hover:border-sky">
              <span className="text-sm text-ink-mute">Seguinte</span>
              <span className="mt-0.5 block font-medium">{next.title}</span>
            </Link>
          )}
        </nav>
      </article>

      <aside className="hidden xl:block">
        <div className="sticky top-24">
          <Toc items={doc.toc} />
        </div>
      </aside>
    </div>
  );
}
