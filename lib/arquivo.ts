// Motor do "Arquivo" — o portfólio técnico em formato de documentação.
// Cada ficheiro em content/arquivo/<secção>/<slug>.md é uma página. Frontmatter simples
// (chave: valor) no topo, entre linhas "---". Lido no build (páginas estáticas).
import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";

const ROOT = path.join(process.cwd(), "content", "arquivo");

// Ordem e nome das secções na barra lateral.
export const SECTIONS = [
  { id: "inicio", title: "Começar" },
  { id: "plataformas", title: "Plataformas web" },
  { id: "bibliotecas", title: "Sistemas de bibliotecas" },
  { id: "produtos", title: "Produtos próprios" },
  { id: "laboratorio", title: "Laboratório" },
  { id: "engenharia", title: "Como trabalhamos" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];

export type DocMeta = {
  slug: string; // "plataformas/pnp"
  section: SectionId;
  title: string;
  summary: string;
  order: number;
  client?: string;
  year?: string;
  status?: string;
  url?: string;
  stack: string[];
  updated?: string;
};

export type TocItem = { id: string; text: string; depth: 2 | 3 };

export type Doc = DocMeta & { html: string; toc: TocItem[]; headings: string[] };

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: raw };
  const data: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  return { data, body: raw.slice(m[0].length) };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function readFile(slug: string): { data: Record<string, string>; body: string } | null {
  const file = path.join(ROOT, `${slug}.md`);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) return null;
  return parseFrontmatter(fs.readFileSync(file, "utf8"));
}

function toMeta(slug: string, data: Record<string, string>): DocMeta {
  return {
    slug,
    section: slug.split("/")[0] as SectionId,
    title: data.title ?? slug,
    summary: data.summary ?? "",
    order: Number(data.order ?? 99),
    client: data.client,
    year: data.year,
    status: data.status,
    url: data.url,
    stack: data.stack ? data.stack.split(",").map((s) => s.trim()) : [],
    updated: data.updated,
  };
}

let cache: DocMeta[] | null = null;

export function listDocs(): DocMeta[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const docs: DocMeta[] = [];
  for (const s of SECTIONS) {
    const dir = path.join(ROOT, s.id);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const slug = `${s.id}/${f.replace(/\.md$/, "")}`;
      docs.push(toMeta(slug, readFile(slug)!.data));
    }
  }
  const order = SECTIONS.map((s) => s.id as string);
  docs.sort((a, b) => order.indexOf(a.section) - order.indexOf(b.section) || a.order - b.order || a.title.localeCompare(b.title));
  cache = docs;
  return docs;
}

export function getDoc(slug: string): Doc | null {
  const file = readFile(slug);
  if (!file) return null;
  const toc: TocItem[] = [];
  const used = new Map<string, number>();

  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const text = this.parser.parseInline(token.tokens);
        if (token.depth === 1) return ""; // o título vem do frontmatter
        let id = slugify(token.text);
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (token.depth === 2 || token.depth === 3) toc.push({ id, text: token.text.replace(/[*_`]/g, ""), depth: token.depth });
        return `<h${token.depth} id="${id}"><a class="heading-anchor" href="#${id}">${text}</a></h${token.depth}>`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const text = this.parser.parseInline(token.tokens);
        const external = /^https?:\/\//.test(token.href);
        return `<a href="${token.href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
      },
      table(this: unknown, token: Tokens.Table) {
        const cell = (c: Tokens.TableCell) => (this as { parser: { parseInline: (t: Tokens.Generic[]) => string } }).parser.parseInline(c.tokens);
        const head = token.header.map((c) => `<th>${cell(c)}</th>`).join("");
        const rows = token.rows.map((r) => `<tr>${r.map((c) => `<td>${cell(c)}</td>`).join("")}</tr>`).join("");
        return `<div class="overflow-x-auto"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      },
    },
  });

  const html = marked.parse(file.body, { async: false }) as string;
  return { ...toMeta(slug, file.data), html, toc, headings: toc.map((t) => t.text) };
}

// Índice leve para a pesquisa (⌘K): título, resumo, secção e cabeçalhos.
export type SearchEntry = { href: string; title: string; section: string; summary: string; keywords: string };

export function searchIndex(): SearchEntry[] {
  return listDocs().map((d) => {
    const doc = getDoc(d.slug)!;
    return {
      href: `/arquivo/${d.slug}`,
      title: d.title,
      section: SECTIONS.find((s) => s.id === d.section)!.title,
      summary: d.summary,
      keywords: [d.client, d.stack.join(" "), doc.headings.join(" ")].filter(Boolean).join(" "),
    };
  });
}

export function neighbours(slug: string): { prev?: DocMeta; next?: DocMeta } {
  const docs = listDocs();
  const i = docs.findIndex((d) => d.slug === slug);
  return { prev: docs[i - 1], next: docs[i + 1] };
}

// Texto integral de todos os documentos, para o assistente "Pergunte".
export function corpus(): { slug: string; title: string; summary: string; body: string }[] {
  return listDocs().map((d) => ({ slug: d.slug, title: d.title, summary: d.summary, body: readFile(d.slug)!.body.trim() }));
}
