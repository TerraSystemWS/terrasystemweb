// Páginas legais (privacidade, termos) em markdown: content/legal/<língua>/<id>.md
import fs from "node:fs";
import path from "node:path";
import { Marked, type Tokens } from "marked";
import type { Locale } from "./i18n";

export type LegalId = "privacidade" | "termos";
export type LegalDoc = { title: string; summary: string; updated: string; html: string };

export function getLegal(locale: Locale, id: LegalId): LegalDoc {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", "legal", locale, `${id}.md`), "utf8");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/)!;
  const data = Object.fromEntries(
    m[1].split("\n").map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]),
  );
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      table(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Table) {
        const cell = (c: Tokens.TableCell) => this.parser.parseInline(c.tokens);
        const head = token.header.map((c) => `<th>${cell(c)}</th>`).join("");
        const rows = token.rows.map((r) => `<tr>${r.map((c) => `<td>${cell(c)}</td>`).join("")}</tr>`).join("");
        return `<div class="overflow-x-auto"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      },
    },
  });
  return { title: data.title, summary: data.summary, updated: data.updated, html: marked.parse(raw.slice(m[0].length), { async: false }) as string };
}
