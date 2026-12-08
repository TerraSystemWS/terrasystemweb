// Gera public/relief/<ilha>.json: grelha de altitudes reais (m) de cada ilha de Cabo
// Verde e do mar à volta, para o relevo do hero.
//
// Fonte: Terrain Tiles (Mapzen/Tilezen, AWS Open Data), formato "terrarium":
// SRTM e outros modelos em terra, ETOPO1/GEBCO no mar (batimetria).
// https://registry.opendata.aws/terrain-tiles/
//
// Correr só quando se muda uma ilha: node scripts/build-relief.mjs [pasta-cache]
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";

// Caixa de cada ilha (lon O/E, lat S/N), sem margem; a margem de mar é acrescentada abaixo.
const ISLANDS = {
  "santo-antao": [-25.36, -24.97, 16.90, 17.20],
  "sao-vicente": [-25.10, -24.85, 16.77, 16.93],
  "santa-luzia": [-24.80, -24.56, 16.59, 16.80], // com os ilhéus Branco e Raso
  "sao-nicolau": [-24.44, -24.02, 16.54, 16.68],
  sal: [-23.00, -22.88, 16.58, 16.86],
  "boa-vista": [-22.98, -22.66, 15.96, 16.23],
  maio: [-23.26, -23.08, 15.11, 15.33],
  santiago: [-23.79, -23.44, 14.90, 15.33, 360], // mais detalhe para o Ilhéu de Santa Maria, na Praia
  fogo: [-24.53, -24.29, 14.80, 15.04],
  brava: [-24.74, -24.65, 14.81, 14.89],
  raso: [-24.60, -24.57, 16.60, 16.625],
  branco: [-24.69, -24.665, 16.645, 16.67],
  rombo: [-24.71, -24.64, 14.95, 14.985],
};

const PAD = 0.35; // margem de mar, em fração do lado maior
const MAX_CELLS = 200; // lado maior da grelha final (por omissão)
const cache = process.argv[2] ?? ".relief-cache";
const out = "public/relief";
mkdirSync(cache, { recursive: true });
mkdirSync(out, { recursive: true });

const lon2x = (lon, z) => ((lon + 180) / 360) * 2 ** z * 256;
const lat2y = (lat, z) => ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) * 2 ** z * 256;

async function tile(z, x, y) {
  const file = join(cache, `${z}-${x}-${y}.png`);
  if (!existsSync(file)) {
    const res = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`);
    if (!res.ok) throw new Error(`tile ${z}/${x}/${y}: ${res.status}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  return PNG.sync.read(readFileSync(file));
}

// Junta os tiles do zoom z numa grelha W×H a começar no píxel global (px0, py0).
async function mosaic(z, px0, py0, W, H) {
  const out = new Float32Array(W * H);
  const fx0 = Math.floor(px0), fy0 = Math.floor(py0);
  for (let ty = Math.floor(fy0 / 256); ty <= Math.floor((fy0 + H - 1) / 256); ty++) {
    for (let tx = Math.floor(fx0 / 256); tx <= Math.floor((fx0 + W - 1) / 256); tx++) {
      const png = await tile(z, tx, ty);
      for (let j = 0; j < 256; j++) {
        const sy = ty * 256 + j - fy0;
        if (sy < 0 || sy >= H) continue;
        for (let i = 0; i < 256; i++) {
          const sx = tx * 256 + i - fx0;
          if (sx < 0 || sx >= W) continue;
          const o = (j * 256 + i) * 4;
          out[sy * W + sx] = png.data[o] * 256 + png.data[o + 1] + png.data[o + 2] / 256 - 32768;
        }
      }
    }
  }
  return out;
}

// Formato compacto: mar arredondado a 10 m e cada valor guardado como diferença para o
// anterior da mesma linha. Comprime bem (gzip/brotli) e lê-se com uma soma acumulada.
function encode(grid, cols) {
  const out = new Array(grid.length);
  let prev = 0;
  for (let k = 0; k < grid.length; k++) {
    const v = grid[k] > 0 ? grid[k] : Math.round(grid[k] / 10) * 10;
    out[k] = k % cols ? v - prev : v;
    prev = v;
  }
  return out;
}

for (const [id, [w0, e0, s0, n0, cells = MAX_CELLS]] of Object.entries(ISLANDS)) {
  // Margem igual nos dois eixos, em metros aproximados.
  const kx = Math.cos((((s0 + n0) / 2) * Math.PI) / 180);
  const spanX = (e0 - w0) * kx, spanY = n0 - s0;
  const pad = Math.max(spanX, spanY) * PAD;
  const [w, e, s, n] = [w0 - pad / kx, e0 + pad / kx, s0 - pad, n0 + pad];

  // Zoom com pelo menos ~6 píxeis de origem por célula final.
  let z = 10;
  while (z < 14 && Math.max(lon2x(e, z) - lon2x(w, z), lat2y(s, z) - lat2y(n, z)) < cells * 6) z++;
  const px0 = lon2x(w, z), px1 = lon2x(e, z), py0 = lat2y(n, z), py1 = lat2y(s, z);
  const W = Math.ceil(px1 - px0), H = Math.ceil(py1 - py0);
  const src = await mosaic(z, px0, py0, W, H);

  // Nos zooms altos o mar vem a 0; a batimetria (ETOPO1/GEBCO) só existe até ao z10.
  // Junta-se: terra do zoom alto, mar do z10 (interpolado), sempre abaixo de 0.
  const LZ = 10, f10 = 2 ** (z - LZ);
  const lx0 = Math.floor(px0 / f10) - 1, ly0 = Math.floor(py0 / f10) - 1;
  const LW = Math.ceil(W / f10) + 3, LH = Math.ceil(H / f10) + 3;
  const sea = await mosaic(LZ, lx0, ly0, LW, LH);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const k = y * W + x;
      if (src[k] > 0) continue;
      const gx = (px0 + x) / f10 - lx0, gy = (py0 + y) / f10 - ly0;
      const i = Math.min(LW - 2, Math.floor(gx)), j = Math.min(LH - 2, Math.floor(gy));
      const fx = gx - i, fy = gy - j;
      const a = sea[j * LW + i], b = sea[j * LW + i + 1], c = sea[(j + 1) * LW + i], d = sea[(j + 1) * LW + i + 1];
      src[k] = Math.min(-1, a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy);
    }
  }

  // Remove picos falsos do modelo (nenhum ponto de Cabo Verde passa dos 2829 m do Fogo):
  // cada píxel fica no máximo 150 m acima do mais alto dos seus vizinhos.
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const k = y * W + x;
      const nb = Math.max(src[k - 1], src[k + 1], src[k - W], src[k + W]);
      if (src[k] > nb + 150 || src[k] > 2850) src[k] = nb;
    }
  }

  // Média por blocos para a grelha final (evita serrilhado na costa).
  const f = Math.max(W, H) / cells;
  const cols = Math.round(W / f), rows = Math.round(H / f);
  const grid = new Int16Array(cols * rows);
  let peak = { i: 0, j: 0, m: -Infinity };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      let sum = 0, cnt = 0, top = -Infinity, land = 0, landSum = 0;
      for (let y = Math.floor(j * f); y < Math.min(H, Math.floor((j + 1) * f)); y++) {
        for (let x = Math.floor(i * f); x < Math.min(W, Math.floor((i + 1) * f)); x++) {
          const v = src[y * W + x];
          sum += v;
          cnt++;
          if (v > top) top = v;
          if (v > 0) { land++; landSum += v; }
        }
      }
      // Em terra guarda a média; os picos ficam com o máximo do bloco para não perderem altura.
      const v = cnt ? sum / cnt : 0;
      let g = top > 0 && top - v > 40 ? (v + top) / 2 : v;
      // Ilhéus mais pequenos do que uma célula (ex.: o Ilhéu de Santa Maria, na Praia):
      // se pelo menos 1/3 do bloco é terra, a célula conta como terra.
      if (land >= cnt / 3 && g <= 0) g = Math.max(2, landSum / land / 2);
      grid[j * cols + i] = Math.round(g);
      if (grid[j * cols + i] > peak.m) peak = { i, j, m: grid[j * cols + i] };
    }
  }

  // Metros por célula (aprox.), para a escala no ecrã.
  const mPerCell = ((e - w) * 111320 * kx) / cols;
  writeFileSync(
    join(out, `${id}.json`),
    JSON.stringify({ cols, rows, mPerCell: Math.round(mPerCell), peak, d: encode(grid, cols) }),
  );
  const land = grid.filter((v) => v > 0).length;
  console.log(`${id}: z${z} ${W}x${H} → ${cols}x${rows}, terra ${((land / grid.length) * 100).toFixed(0)}%, pico ${peak.m} m`);
}
