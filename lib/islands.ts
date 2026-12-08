// As terras de Cabo Verde para o hero: as 10 ilhas e os ilhéus principais.
// O relevo de cada uma é real: public/relief/<id>.json, gerado por scripts/build-relief.mjs
// a partir dos Terrain Tiles (SRTM em terra, ETOPO1/GEBCO no mar).

export type Scene = {
  id: string;
  name: string;
  kind: "ilha" | "ilhéu";
  coords: string;
  peakName: string;
  peakM: number; // altitude oficial do ponto mais alto
};

export const SCENES: Scene[] = [
  { id: "santo-antao", name: "Santo Antão", kind: "ilha", coords: "17°04′ N 25°10′ O", peakName: "Tope de Coroa", peakM: 1979 },
  { id: "sao-vicente", name: "São Vicente", kind: "ilha", coords: "16°50′ N 24°58′ O", peakName: "Monte Verde", peakM: 725 },
  { id: "santa-luzia", name: "Santa Luzia", kind: "ilha", coords: "16°46′ N 24°45′ O", peakName: "Topona", peakM: 395 },
  { id: "sao-nicolau", name: "São Nicolau", kind: "ilha", coords: "16°36′ N 24°16′ O", peakName: "Monte Gordo", peakM: 1312 },
  { id: "sal", name: "Sal", kind: "ilha", coords: "16°44′ N 22°56′ O", peakName: "Monte Grande", peakM: 406 },
  { id: "boa-vista", name: "Boa Vista", kind: "ilha", coords: "16°06′ N 22°49′ O", peakName: "Monte Estância", peakM: 387 },
  { id: "maio", name: "Maio", kind: "ilha", coords: "15°13′ N 23°10′ O", peakName: "Monte Penoso", peakM: 437 },
  { id: "santiago", name: "Santiago", kind: "ilha", coords: "15°05′ N 23°38′ O", peakName: "Pico da Antónia", peakM: 1392 },
  { id: "fogo", name: "Fogo", kind: "ilha", coords: "14°57′ N 24°21′ O", peakName: "Pico do Fogo", peakM: 2829 },
  { id: "brava", name: "Brava", kind: "ilha", coords: "14°51′ N 24°42′ O", peakName: "Monte Fontainhas", peakM: 976 },
  { id: "raso", name: "Ilhéu Raso", kind: "ilhéu", coords: "16°37′ N 24°35′ O", peakName: "Raso", peakM: 164 },
  { id: "branco", name: "Ilhéu Branco", kind: "ilhéu", coords: "16°39′ N 24°41′ O", peakName: "Branco", peakM: 327 },
  { id: "rombo", name: "Ilhéus do Rombo", kind: "ilhéu", coords: "14°58′ N 24°40′ O", peakName: "Ilhéu Grande", peakM: 96 },
];

export type Relief = { cols: number; rows: number; mPerCell: number; peak: { i: number; j: number; m: number }; data: Int16Array };

export async function loadRelief(id: string): Promise<Relief> {
  const res = await fetch(`/relief/${id}.json`);
  if (!res.ok) throw new Error(`relevo ${id}: ${res.status}`);
  const j = (await res.json()) as Omit<Relief, "data"> & { d: number[] };
  // Cada valor é a diferença para o anterior na mesma linha (ver scripts/build-relief.mjs).
  const data = new Int16Array(j.d.length);
  for (let k = 0; k < j.d.length; k++) data[k] = k % j.cols ? data[k - 1] + j.d[k] : j.d[k];
  return { cols: j.cols, rows: j.rows, mPerCell: j.mPerCell, peak: j.peak, data };
}

// Escolhe uma cena diferente da última vista neste browser.
// ?ilha=<id> força uma cena (útil para rever cada uma).
export function pickScene(): Scene {
  const forced = SCENES.find((s) => s.id === new URLSearchParams(location.search).get("ilha"));
  if (forced) return forced;
  let last: string | null = null;
  try { last = localStorage.getItem("terra-hero-scene"); } catch {}
  const pool = SCENES.filter((s) => s.id !== last);
  const scene = pool[Math.floor(Math.random() * pool.length)];
  try { localStorage.setItem("terra-hero-scene", scene.id); } catch {}
  return scene;
}
