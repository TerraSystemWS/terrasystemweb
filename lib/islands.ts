// As terras de Cabo Verde para o hero: as 10 ilhas e os ilhéus principais.
// Cada cena é uma aproximação procedural (não um modelo digital de terreno real):
// massas elípticas com a orientação e proporções aproximadas de cada ilha, os
// picos com nome no sítio certo e os ilhéus vizinhos à volta.
// Coordenadas em unidades do raio da cena: x para leste, y para sul.

export type Peak = { x: number; y: number; h: number; s: number };

export type Mass = {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot?: number; // graus, sentido anti-horário a partir de leste
  base: number; // altura do relevo de fundo no centro
  peaks?: Peak[];
  dips?: Peak[]; // depressões: baías, caldeiras
  rough?: number; // quanto o ruído enruga a costa (por omissão 1)
};

export type Scene = {
  id: string;
  name: string;
  kind: "ilha" | "ilhéu";
  coords: string;
  peakName: string;
  peakM: number;
  masses: Mass[];
  fogo?: boolean; // usa o cone com caldeira
  zoom?: number; // escala no ecrã (por omissão 1), para ilhas compridas caberem
};

const islet = (x: number, y: number, r: number, base = 0.28, rot = 0, ry = r): Mass => ({
  x, y, rx: r, ry, rot, base, rough: 0.5,
});

export const SCENES: Scene[] = [
  {
    id: "santo-antao", name: "Santo Antão", kind: "ilha", coords: "17°04′ N 25°10′ O",
    peakName: "Tope de Coroa", peakM: 1979,
    masses: [{
      x: 0, y: 0, rx: 1.02, ry: 0.55, rot: 25, base: 0.6,
      peaks: [
        { x: -0.55, y: 0.2, h: 0.55, s: 0.03 },
        { x: -0.05, y: 0.02, h: 0.4, s: 0.05 },
        { x: 0.4, y: -0.2, h: 0.32, s: 0.05 },
      ],
    }],
  },
  {
    id: "sao-vicente", name: "São Vicente", kind: "ilha", coords: "16°50′ N 24°58′ O",
    peakName: "Monte Verde", peakM: 725,
    masses: [
      {
        x: 0, y: 0, rx: 0.9, ry: 0.62, rot: 10, base: 0.55,
        peaks: [{ x: 0.3, y: -0.1, h: 0.55, s: 0.03 }, { x: -0.35, y: 0.25, h: 0.25, s: 0.04 }],
        dips: [{ x: -0.6, y: -0.38, h: 0.75, s: 0.07 }], // baía do Porto Grande
      },
      islet(-0.62, -0.42, 0.05, 0.3), // ilhéu dos Pássaros
    ],
  },
  {
    id: "santa-luzia", name: "Santa Luzia", kind: "ilha", coords: "16°46′ N 24°45′ O",
    peakName: "Topona", peakM: 395,
    masses: [
      { x: -0.3, y: -0.35, rx: 0.62, ry: 0.26, rot: 30, base: 0.7, peaks: [{ x: -0.32, y: -0.33, h: 0.4, s: 0.02 }] },
      islet(0.2, 0.32, 0.13, 0.75, 15, 0.08), // Branco
      islet(0.78, 0.62, 0.16, 0.55, -10, 0.12), // Raso
    ],
  },
  {
    id: "sao-nicolau", name: "São Nicolau", kind: "ilha", coords: "16°36′ N 24°16′ O",
    peakName: "Monte Gordo", peakM: 1312,
    masses: [
      { x: -0.45, y: -0.08, rx: 0.52, ry: 0.42, rot: 10, base: 0.6, peaks: [{ x: -0.48, y: -0.12, h: 0.55, s: 0.025 }] },
      { x: 0.42, y: 0.12, rx: 0.62, ry: 0.17, rot: -12, base: 0.45, peaks: [{ x: 0.3, y: 0.1, h: 0.2, s: 0.02 }] },
    ],
  },
  {
    id: "sal", name: "Sal", kind: "ilha", coords: "16°44′ N 22°56′ O",
    peakName: "Monte Grande", peakM: 406, zoom: 0.84,
    masses: [
      {
        x: 0, y: 0, rx: 0.4, ry: 1.0, rot: -8, base: 0.4,
        peaks: [{ x: 0.05, y: -0.45, h: 0.75, s: 0.015 }, { x: -0.1, y: -0.15, h: 0.35, s: 0.01 }, { x: 0.12, y: 0.2, h: 0.25, s: 0.01 }],
        dips: [{ x: 0.22, y: -0.3, h: 0.25, s: 0.008 }], // Pedra de Lume
      },
      islet(-0.5, 0.15, 0.04), // Rabo de Junco
    ],
  },
  {
    id: "boa-vista", name: "Boa Vista", kind: "ilha", coords: "16°06′ N 22°49′ O",
    peakName: "Monte Estância", peakM: 387,
    masses: [
      {
        x: 0, y: 0, rx: 0.9, ry: 0.78, rot: 5, base: 0.4,
        peaks: [{ x: 0.2, y: 0.3, h: 0.75, s: 0.02 }, { x: 0.35, y: -0.25, h: 0.45, s: 0.02 }, { x: -0.2, y: 0.05, h: 0.3, s: 0.03 }],
      },
      islet(-1.02, -0.3, 0.07), // Sal Rei
      islet(-0.25, 0.92, 0.045), // Curral Velho
    ],
  },
  {
    id: "maio", name: "Maio", kind: "ilha", coords: "15°13′ N 23°10′ O",
    peakName: "Monte Penoso", peakM: 437,
    masses: [{
      x: 0, y: 0, rx: 0.62, ry: 0.86, rot: -5, base: 0.4,
      peaks: [{ x: 0.12, y: -0.05, h: 0.75, s: 0.02 }, { x: -0.15, y: -0.4, h: 0.35, s: 0.02 }, { x: 0.2, y: 0.4, h: 0.3, s: 0.02 }],
    }],
  },
  {
    id: "santiago", name: "Santiago", kind: "ilha", coords: "15°05′ N 23°38′ O",
    peakName: "Pico da Antónia", peakM: 1392, zoom: 0.84,
    masses: [
      {
        x: 0, y: 0, rx: 0.5, ry: 1.0, rot: 18, base: 0.55,
        peaks: [{ x: -0.02, y: 0.18, h: 0.6, s: 0.02 }, { x: -0.18, y: -0.45, h: 0.45, s: 0.025 }],
      },
      islet(0.38, 0.92, 0.035, 0.25), // ilhéu de Santa Maria, frente à Praia
    ],
  },
  {
    id: "fogo", name: "Fogo", kind: "ilha", coords: "14°57′ N 24°21′ O",
    peakName: "Pico do Fogo", peakM: 2829, fogo: true, masses: [],
  },
  {
    id: "brava", name: "Brava", kind: "ilha", coords: "14°51′ N 24°42′ O",
    peakName: "Monte Fontainhas", peakM: 976,
    masses: [
      { x: -0.15, y: 0.12, rx: 0.62, ry: 0.56, base: 0.7, peaks: [{ x: -0.22, y: 0.1, h: 0.45, s: 0.04 }] },
      islet(0.62, -0.6, 0.13, 0.55, 30, 0.08), // ilhéu Grande
      islet(0.86, -0.45, 0.07, 0.45), // ilhéu de Cima
      islet(0.42, -0.78, 0.04, 0.35), // ilhéu Luís Carneiro
    ],
  },
  {
    id: "raso", name: "Ilhéu Raso", kind: "ilhéu", coords: "16°37′ N 24°35′ O",
    peakName: "Raso", peakM: 164,
    masses: [
      { x: 0.1, y: 0.1, rx: 0.78, ry: 0.55, rot: -10, base: 0.75, peaks: [{ x: 0.25, y: 0.0, h: 0.35, s: 0.05 }], rough: 0.7 },
      islet(-0.95, -0.7, 0.32, 0.6, 15, 0.18), // Branco, a noroeste
    ],
  },
  {
    id: "branco", name: "Ilhéu Branco", kind: "ilhéu", coords: "16°39′ N 24°41′ O",
    peakName: "Branco", peakM: 327,
    masses: [
      { x: 0, y: 0, rx: 0.9, ry: 0.36, rot: 15, base: 0.75, peaks: [{ x: 0.1, y: -0.05, h: 0.45, s: 0.02 }], rough: 0.6 },
    ],
  },
  {
    id: "rombo", name: "Ilhéus do Rombo", kind: "ilhéu", coords: "14°58′ N 24°40′ O",
    peakName: "Ilhéu Grande", peakM: 96,
    masses: [
      { x: -0.2, y: 0.1, rx: 0.58, ry: 0.34, rot: 30, base: 0.85, rough: 0.6 },
      { x: 0.55, y: 0.3, rx: 0.3, ry: 0.24, base: 0.6, rough: 0.6 },
      islet(-0.55, -0.6, 0.14, 0.5),
      islet(0.35, -0.5, 0.09, 0.4),
    ],
  },
];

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
