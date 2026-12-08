"use client";

import { useEffect, useRef, useState } from "react";
import { loadRelief, pickScene, type Relief, type Scene } from "@/lib/islands";

// Relevo real das ilhas de Cabo Verde (ver lib/islands.ts e scripts/build-relief.mjs).
// A cada visita é escolhida uma ilha ou ilhéu diferente. As isolinhas são calculadas no
// browser com marching squares sobre a grelha de altitudes: a costa a tracejado, as
// curvas de nível por dentro e as batimétricas por fora. O cursor levanta o terreno à
// sua volta e a leitura mostra a altitude (ou a profundidade) real no ponto.

const LAND_STEPS = [10, 20, 25, 50, 100, 200];
const SEA_LEVELS = [-50, -100, -200, -500, -1000, -1500, -2000, -2500, -3000, -3500];
const COAST = 0.5; // m: um pouco acima de zero, para o mar raso não fazer ruído

// Equidistância "redonda" para ter umas 12 a 16 curvas de nível em terra.
const landStep = (max: number) => LAND_STEPS.find((s) => max / s <= 16) ?? 200;

type Pointer = { x: number; y: number; strength: number };

function contour(ctx: CanvasRenderingContext2D, field: Float32Array, cols: number, rows: number, cell: number, level: number) {
  ctx.beginPath();
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const a = field[j * cols + i], b = field[j * cols + i + 1];
      const c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
      if (Number.isNaN(a + b + c + d)) continue;
      const idx = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
      if (idx === 0 || idx === 15) continue;
      const x = i * cell, y = j * cell;
      const top = () => [x + cell * ((level - a) / (b - a)), y] as const;
      const right = () => [x + cell, y + cell * ((level - b) / (c - b))] as const;
      const bottom = () => [x + cell * ((level - d) / (c - d)), y + cell] as const;
      const left = () => [x, y + cell * ((level - a) / (d - a))] as const;
      const seg = (p: readonly [number, number], q: readonly [number, number]) => {
        ctx.moveTo(p[0], p[1]);
        ctx.lineTo(q[0], q[1]);
      };
      switch (idx) {
        case 1: case 14: seg(left(), bottom()); break;
        case 2: case 13: seg(bottom(), right()); break;
        case 3: case 12: seg(left(), right()); break;
        case 4: case 11: seg(top(), right()); break;
        case 5: seg(left(), top()); seg(bottom(), right()); break;
        case 6: case 9: seg(top(), bottom()); break;
        case 7: case 8: seg(left(), top()); break;
        case 10: seg(left(), bottom()); seg(top(), right()); break;
      }
    }
  }
  ctx.stroke();
}

export function TerrainHero({ locale = "pt" }: { locale?: "pt" | "en" }) {
  const en = locale === "en";
  const num = (n: number) => n.toLocaleString(en ? "en-US" : "pt-PT");
  const canvas = useRef<HTMLCanvasElement>(null);
  const [readout, setReadout] = useState<{ x: number; y: number; m: number } | null>(null);
  const [scene, setScene] = useState<Scene | null>(null);
  const [relief, setRelief] = useState<Relief | null>(null);

  // Escolhida só no browser (depois da hidratação), para não haver diferença entre
  // o HTML do servidor e o do cliente.
  useEffect(() => {
    const s = pickScene();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setScene(s);
    let alive = true;
    loadRelief(s.id).then((r) => alive && setRelief(r)).catch((e) => console.warn(e));
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (!scene || !relief) return;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { cols: gc, rows: gr, data } = relief;
    const maxLand = Math.max(1, relief.peak.m);
    const step = landStep(maxLand);
    const calib = scene.peakM / maxLand; // a leitura bate com a altitude oficial do pico
    // Ilhéus com poucas células (ex.: o Ilhéu de Santa Maria, na Praia) ficam abaixo da
    // resolução do ecrã e as isolinhas podem perdê-los: desenham-se à parte, à escala
    // mas com um tamanho mínimo visível.
    const islets: { x: number; y: number; n: number }[] = [];
    {
      const seen = new Uint8Array(data.length);
      for (let k = 0; k < data.length; k++) {
        if (seen[k] || data[k] <= COAST) continue;
        const stack = [k];
        seen[k] = 1;
        let n = 0, sx = 0, sy = 0;
        while (stack.length) {
          const q = stack.pop()!;
          n++;
          sx += q % gc;
          sy += Math.floor(q / gc);
          for (const d of [1, -1, gc, -gc]) {
            const r = q + d;
            if (r >= 0 && r < data.length && !seen[r] && data[r] > COAST) { seen[r] = 1; stack.push(r); }
          }
        }
        if (n >= 2 && n <= 40) islets.push({ x: sx / n, y: sy / n, n });
      }
    }
    let w = 0, h = 0, dpr = 1, cell = 6, cols = 0, rows = 0;
    let base = new Float32Array(0), field = new Float32Array(0);
    let ox = 0, oy = 0, scale = 1;
    let raf = 0;
    const t0 = performance.now();
    const intro = reduce ? 0 : 1600;
    let pointer: Pointer | null = null;
    let target: { x: number; y: number } | null = null;

    // Altitude real (m) num ponto do ecrã, por interpolação bilinear; NaN fora da grelha.
    const sample = (sx: number, sy: number) => {
      const gx = (sx - ox) / scale, gy = (sy - oy) / scale;
      if (gx < 0 || gy < 0 || gx > gc - 1 || gy > gr - 1) return NaN;
      const i = Math.min(gc - 2, Math.floor(gx)), j = Math.min(gr - 2, Math.floor(gy));
      const fx = gx - i, fy = gy - j;
      const a = data[j * gc + i], b = data[j * gc + i + 1], c = data[(j + 1) * gc + i], d = data[(j + 1) * gc + i + 1];
      return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
    };

    const resize = () => {
      const rect = el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      const wide = w > 900;
      cell = wide ? 5 : 6;
      // Desktop: à direita do texto. Telemóvel: por cima do texto (o hero é mais alto).
      const area = wide ? { x: w * 0.38, y: 0, w: w * 0.62, h } : { x: 0, y: h * 0.02, w, h: h * 0.4 };
      scale = Math.min(area.w / (gc - 1), area.h / (gr - 1)) * 1.12;
      ox = area.x + (area.w - (gc - 1) * scale) / 2;
      oy = area.y + (area.h - (gr - 1) * scale) / 2;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      base = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) base[j * cols + i] = sample(i * cell, j * cell);
      field = new Float32Array(base);
    };

    const draw = (now: number) => {
      const p = intro ? Math.min(1, (now - t0) / intro) : 1;
      const ease = 1 - (1 - p) ** 3;

      // O cursor levanta o terreno (só em terra e perto da costa).
      field.set(base);
      if (pointer) {
        const r = 70, amp = maxLand * 0.2 * pointer.strength;
        const i0 = Math.max(0, Math.floor((pointer.x - r * 2) / cell)), i1 = Math.min(cols - 1, Math.ceil((pointer.x + r * 2) / cell));
        const j0 = Math.max(0, Math.floor((pointer.y - r * 2) / cell)), j1 = Math.min(rows - 1, Math.ceil((pointer.y + r * 2) / cell));
        for (let j = j0; j <= j1; j++) {
          for (let i = i0; i <= i1; i++) {
            const k = j * cols + i;
            if (Number.isNaN(field[k])) continue;
            const dx = i * cell - pointer.x, dy = j * cell - pointer.y;
            field[k] += amp * Math.exp(-(dx * dx + dy * dy) / (2 * r * r));
          }
        }
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.setLineDash([]);

      // 1. Batimétricas, cada vez mais claras com a profundidade.
      ctx.lineWidth = 0.8;
      SEA_LEVELS.forEach((level, n) => {
        ctx.strokeStyle = `rgba(110,155,200,${(0.5 - n * 0.04) * ease})`;
        contour(ctx, field, cols, rows, cell, level);
      });
      // 2. Curvas de nível em terra, a subir durante a entrada; mestras a cada 5.
      const top = maxLand * 1.3 * ease;
      for (let level = step; level <= top; level += step) {
        const index = (level / step) % 5 === 0;
        ctx.strokeStyle = index ? "rgba(25,103,174,0.85)" : "rgba(25,103,174,0.4)";
        ctx.lineWidth = index ? 1.25 : 0.75;
        contour(ctx, field, cols, rows, cell, level);
      }

      // 3. Linha de costa a tracejado.
      ctx.strokeStyle = `rgba(16,73,126,${0.95 * ease})`;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 4]);
      contour(ctx, field, cols, rows, cell, COAST);
      ctx.setLineDash([]);

      // Ilhéus pequenos, sempre visíveis.
      ctx.strokeStyle = `rgba(16,73,126,${0.95 * ease})`;
      ctx.lineWidth = 1.2;
      for (const it of islets) {
        const r = Math.max(2.5, (Math.sqrt(it.n) * scale) / 2);
        ctx.beginPath();
        ctx.arc(ox + it.x * scale, oy + it.y * scale, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Tudo esbatido nas bordas da grelha, para não se ver o retângulo dos dados
      // (nem as ilhas vizinhas cortadas a direito).
      const gcx = ox + ((gc - 1) * scale) / 2, gcy = oy + ((gr - 1) * scale) / 2;
      const rad = (Math.max(gc, gr) * scale) / 2;
      const mask = ctx.createRadialGradient(gcx, gcy, rad * 0.6, gcx, gcy, rad);
      mask.addColorStop(0, "rgba(0,0,0,1)");
      mask.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      return p < 1;
    };

    // Desenha só quando é preciso: na entrada e enquanto o cursor mexe no terreno.
    const tick = (now: number) => {
      raf = 0;
      if (pointer && target) {
        pointer.x += (target.x - pointer.x) * 0.2;
        pointer.y += (target.y - pointer.y) * 0.2;
        pointer.strength = Math.min(1, pointer.strength + 0.08);
      } else if (pointer) {
        pointer.strength -= 0.06;
        if (pointer.strength <= 0) pointer = null;
      }
      const animating = draw(now);
      const settling = pointer && (!target || Math.abs(target.x - pointer.x) + Math.abs(target.y - pointer.y) > 0.5 || pointer.strength < 1);
      if (animating || settling) raf = requestAnimationFrame(tick);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    resize();
    kick();
    const ro = new ResizeObserver(() => { resize(); kick(); });
    ro.observe(el);

    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType === "touch") return; // no telemóvel não deforma ao fazer scroll
      const rect = el.getBoundingClientRect();
      const sx = ev.clientX - rect.left, sy = ev.clientY - rect.top;
      target = { x: sx, y: sy };
      if (!pointer) pointer = { x: sx, y: sy, strength: 0 };
      const m = sample(sx, sy);
      setReadout(Number.isNaN(m) ? null : { x: sx, y: sy, m: m > COAST ? Math.round(m * calib) : Math.round(m) });
      kick();
    };
    const onLeave = () => { target = null; setReadout(null); kick(); };
    const host = el.parentElement!;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [scene, relief]);

  return (
    <>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
      {readout && (
        <div
          aria-hidden
          className="pointer-events-none absolute z-10 hidden -translate-y-full translate-x-3 rounded bg-white/90 px-2 py-1 font-mono text-xs text-ink shadow-sm ring-1 ring-line md:block"
          style={{ left: readout.x, top: readout.y - 6 }}
        >
          {readout.m > 0
            ? `${num(Math.min(readout.m, scene?.peakM ?? readout.m))} m`
            : readout.m < -5
              ? `${num(-readout.m)} m ${en ? "deep" : "de profundidade"}`
              : en ? "sea level" : "nível do mar"}
        </div>
      )}
      {scene && (
        <p className="absolute bottom-4 right-5 z-10 hidden max-w-sm text-right text-xs text-ink-mute sm:block sm:right-8">
          {scene.name}, {en ? scene.coords.replace(/ O$/, " W") : scene.coords}. {en ? "Highest point" : "Ponto mais alto"}: {scene.peakName}, {num(scene.peakM)} m.
          <br />
          {en
            ? "Real relief and seabed (SRTM, ETOPO1), drawn in your browser; move the cursor to measure."
            : "Relevo e fundo do mar reais (SRTM, ETOPO1), desenhados no seu browser; passe o cursor para medir."}
        </p>
      )}
    </>
  );
}
