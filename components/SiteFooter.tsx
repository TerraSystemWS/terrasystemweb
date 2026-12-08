import Link from "next/link";
import { chrome, routes, type Locale } from "@/lib/i18n";

// Faixa de isolinhas no topo do rodapé: o mesmo vocabulário do hero, em estático.
function contourPaths(): { d: string; index: boolean }[] {
  const W = 1600, lines = 10, steps = 120;
  return Array.from({ length: lines }, (_, k) => {
    const base = 62 + k * 10;
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * W;
      const t = x / W;
      // um "monte" a ~70% da largura que empurra as linhas para cima
      const hill = 48 * Math.exp(-((t - 0.72) ** 2) / 0.006) * (1 - k / (lines + 1)) + 14 * Math.exp(-((t - 0.25) ** 2) / 0.02) * (1 - k / (lines + 1));
      const y = base - hill + Math.sin(t * 9 + k * 0.6) * 3 + Math.sin(t * 23 + k) * 1.4;
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return { d, index: k % 5 === 0 };
  });
}

const infra = ["AWS", "Google Cloud", "Vercel", "Cloudflare", "Docker"];

export function SiteFooter({ locale = "pt" }: { locale?: Locale }) {
  const t = chrome[locale];
  const f = t.footer;
  const r = routes[locale];
  const groups = [
    {
      title: f.company,
      links: [
        { href: r.services, label: t.nav.services },
        { href: r.lab, label: t.nav.lab },
        { href: r.about, label: t.nav.about },
        { href: r.contact, label: t.nav.contact },
      ],
    },
    {
      title: f.clients,
      links: [
        { href: "/portal", label: t.clientArea },
        { href: "/portal/faturas", label: f.payInvoice },
        { href: "/portal/suporte", label: f.support },
        { href: r.status, label: f.status },
      ],
    },
  ];
  return (
    <footer className="relative overflow-hidden bg-night text-mist">
      <svg aria-hidden viewBox="0 0 1600 170" preserveAspectRatio="none" className="block h-28 w-full md:h-40">
        <rect width="1600" height="170" fill="var(--color-paper)" />
        <path d={`${contourPaths()[0].d}L1600 170L0 170Z`} fill="var(--color-night)" />
        {contourPaths().slice(1).map((p, i) => (
          <path key={i} d={p.d} fill="none" stroke={p.index ? "#1967ae" : "#1d3650"} strokeWidth={p.index ? 1.4 : 1} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>

      <div className="mx-auto max-w-[84rem] px-5 pb-10 pt-10 sm:px-8 md:pt-14">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="logo-mark size-10 text-sky" aria-hidden />
              <span className="font-display text-2xl font-semibold tracking-[-0.03em] text-white">TerraSystem</span>
            </div>
            <p className="mt-6 max-w-sm leading-relaxed">
              {f.blurb}
            </p>
            <a
              href="mailto:comercial@terrasystem.cv"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-night-line px-4 py-2 text-sm text-white transition-colors hover:border-sky"
            >
              <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
              comercial@terrasystem.cv
            </a>
          </div>

          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title} className="text-sm">
              <h2 className="font-sans text-sm font-medium text-white">{g.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href as never} className="hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="text-sm">
            <h2 className="font-sans text-sm font-medium text-white">{f.infra}</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {infra.map((i) => (
                <li key={i} className="rounded-full border border-night-line px-2.5 py-1 text-xs">{i}</li>
              ))}
            </ul>
            <p className="mt-5 leading-relaxed">Fazenda, Rua Caixa Económica<br />Praia, Cabo Verde</p>
          </div>
        </div>

        <p aria-hidden className="pointer-events-none mt-16 select-none font-display text-[clamp(4rem,15vw,13rem)] font-semibold leading-[0.8] tracking-[-0.05em] text-night-line/70">
          TerraSystem
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-night-line pt-6 text-xs text-sky">
          <p>© {new Date().getFullYear()} {f.legal}</p>
          <p className="flex flex-wrap items-center gap-4">
            <Link href={r.privacy} className="hover:text-white">{f.privacy}</Link>
            <Link href={r.terms} className="hover:text-white">{f.terms}</Link>
            <span>Praia, 14°55′ N 23°31′ {locale === "pt" ? "O" : "W"}</span>
            {/* Porta discreta para o arquivo técnico: só quem sabe procura aqui (ou usa ⌘K). */}
            <Link href="/arquivo" className="text-night-line transition-colors hover:text-sky" title="Arquivo técnico">
              arquivo
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
