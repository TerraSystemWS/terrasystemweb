import fs from "node:fs";
import path from "node:path";

// Para acrescentar ou trocar um logótipo: pôr o ficheiro em public/clientes/<id>.svg
// (ou .png/.webp). Sem ficheiro, mostra o nome do cliente como marca tipográfica.
const clients: { id: string; name: string; url?: string }[] = [
  { id: "biblioteca-nacional", name: "Biblioteca Nacional de Cabo Verde", url: "https://catalogo.bn.cv" },
  { id: "stj", name: "Supremo Tribunal de Justiça", url: "https://biblioteca.stj.cv" },
  // Biblioteca do INE: catálogo Koha só na intranet, por isso sem ligação.
  { id: "ine", name: "Instituto Nacional de Estatística" },
  { id: "cnad", name: "CNAD", url: "http://cib.cnad.cv" },
  { id: "pnp", name: "Prémio Nacional de Publicidade", url: "https://pnp.cv" },
  { id: "eme", name: "Eme Marketing e Eventos", url: "https://eme.cv" },
  { id: "zebra-travel", name: "Zebra Travel", url: "https://www.zebratravel.net" },
  { id: "rentacar-verde", name: "Rent a Car Verde", url: "https://www.rentacarverde.cv" },
  { id: "africa-business", name: "Africa Business", url: "https://africabusiness.cv" },
];

const DIR = path.join(process.cwd(), "public", "clientes");

function logoFor(id: string): string | null {
  for (const ext of ["svg", "png", "webp"]) {
    if (fs.existsSync(path.join(DIR, `${id}.${ext}`))) return `/clientes/${id}.${ext}`;
  }
  return null;
}

export function ClientLogos({ locale = "pt" }: { locale?: "pt" | "en" }) {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
      {clients.map((c) => {
        const logo = logoFor(c.id);
        const box = "group flex h-28 flex-col items-center justify-center gap-2 px-5 text-center";
        const body = (
          <>
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element -- logótipos SVG/PNG de tamanhos variados
              <img
                src={logo}
                alt={c.name}
                className="max-h-11 max-w-[9.5rem] object-contain opacity-75 grayscale transition group-hover:opacity-100 group-hover:grayscale-0"
              />
            ) : (
              <span className="font-display text-[1.05rem] font-semibold leading-tight text-ink-soft group-hover:text-ink">{c.name}</span>
            )}
            <span className="text-xs text-ink-mute group-hover:text-brand">
              {c.url ? c.url.replace(/^https?:\/\/(www\.)?/, "") : locale === "en" ? "Library, intranet" : "Biblioteca, intranet"}
              {c.url && <span className="sr-only">{locale === "en" ? " (opens in a new tab)" : " (abre noutro separador)"}</span>}
            </span>
          </>
        );
        return (
          <li key={c.id} className="bg-white">
            {c.url ? (
              <a href={c.url} target="_blank" rel="noopener noreferrer" className={`${box} hover:bg-paper/60`}>{body}</a>
            ) : (
              <div className={box}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
