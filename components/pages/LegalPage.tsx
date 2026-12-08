import { getLegal, type LegalId } from "@/lib/legal";
import { date } from "@/lib/format";
import type { Locale } from "@/lib/i18n";

const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export function LegalPage({ locale, id }: { locale: Locale; id: LegalId }) {
  const doc = getLegal(locale, id);
  const [y, m, d] = doc.updated.split("-").map(Number);
  const updated = locale === "pt" ? `Atualizada a ${date(doc.updated)}` : `Updated ${d} ${MONTHS_EN[m - 1]} ${y}`;
  return (
    <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 md:py-28">
      <h1 className="max-w-3xl font-display text-display font-semibold">{doc.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{doc.summary}</p>
      <p className="mt-3 text-sm text-ink-mute">{updated}</p>
      <div className="prose-doc mt-12" dangerouslySetInnerHTML={{ __html: doc.html }} />
    </div>
  );
}

export function legalMeta(locale: Locale, id: LegalId) {
  const doc = getLegal(locale, id);
  return { title: doc.title, description: doc.summary };
}
