"use client";

import { useEffect, useRef, useState } from "react";
import { pickScene, type Mass, type Scene } from "@/lib/islands";

// Relevo procedural das ilhas de Cabo Verde (ver lib/islands.ts). A cada visita é
// escolhida uma ilha ou ilhéu diferente. As isolinhas são calculadas a cada fotograma
// com marching squares sobre uma grelha de alturas; o cursor levanta o terreno à sua
// volta e a leitura mostra a altitude no ponto. Tudo corre no browser, sem imagens.

const STEP = 0.05; // equidistância entre isolinhas (em unidades de altura)

function hash(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function valueNoise(x: number, y: number): number {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number): number {
  return valueNoise(x, y) * 0.55 + valueNoise(x * 2.1, y * 2.1) * 0.28 + valueNoise(x * 4.3, y * 4.3) * 0.17;
}

type Pointer = { x: number; y: number; strength: number };

// Fogo: cone vulcânico, caldeira (Chã das Caldeiras) aberta a leste e o Pico no interior.
function fogoHeight(x: number, y: number, n: number): number {
  const r = Math.hypot(x, y * 1.08);
  let h = 1.05 - r * 1.08 + n * 0.22 * Math.min(1, r + 0.3);
  const cx = x - 0.12, cy = y + 0.02;
  const cr = Math.hypot(cx, cy);
  const open = 0.5 + 0.5 * Math.tanh((cx - 0.05) * 6);
  h -= 0.36 * Math.exp(-(cr * cr) / 0.07) * (1 - 0.65 * open);
  const px = x - 0.2, py = y - 0.05;
  h += 0.5 * Math.exp(-(px * px + py * py) / 0.012);
  return h;
}

function massHeight(m: Mass, x: number, y: number, n: number): number {
  const th = ((m.rot ?? 0) * Math.PI) / 180;
  const dx = x - m.x, dy = -(y - m.y); // y para cima, para a rotação ser anti-horária no ecrã
  const u = dx * Math.cos(th) + dy * Math.sin(th);
  const v = -dx * Math.sin(th) + dy * Math.cos(th);
  const d = Math.hypot(u / m.rx, v / m.ry) + n * 0.32 * (m.rough ?? 1);
  let h = d < 1 ? (1 - d) * m.base : (1 - d) * 0.45;
  const inside = Math.max(0, Math.min(1, (1.05 - d) * 4));
  for (const p of m.peaks ?? []) h += p.h * inside * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / p.s);
  for (const p of m.dips ?? []) h -= p.h * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / p.s);
  return h;
}

function height(scene: Scene, x: number, y: number, t: number, p: Pointer | null): number {
  const n = fbm(x * 2.2 + t * 0.04, y * 2.2 - t * 0.03) - 0.5;
  let h: number;
  if (scene.fogo) h = fogoHeight(x, y, n);
  else {
    h = -Infinity;
    for (const m of scene.masses) h = Math.max(h, massHeight(m, x, y, n));
  }
  if (p) {
    const dx = x - p.x, dy = y - p.y;
    h += 0.22 * p.strength * Math.exp(-(dx * dx + dy * dy) / 0.02);
  }
  return h;
}

export function TerrainHero({ locale = "pt" }: { locale?: "pt" | "en" }) {
  const en = locale === "en";
  const num = (n: number) => n.toLocaleString(en ? "en-US" : "pt-PT");
  const canvas = useRef<HTMLCanvasElement>(null);
  const [readout, setReadout] = useState<{ x: number; y: number; m: number } | null>(null);
  const [scene, setScene] = useState<Scene | null>(null);

  // Escolhida só no browser (depois da hidratação), para não haver diferença entre
  // o HTML do servidor e o do cliente.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setScene(pickScene()), []);

  useEffect(() => {
    if (!scene) return;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, cell = 7, cols = 0, rows = 0;
    let field = new Float32Array(0);
    let raf = 0, visible = true, last = 0;
    const t0 = performance.now();
    let pointer: Pointer | null = null;
    let target: { x: number; y: number } | null = null;
    let sceneMax = 1;

    // geometria da ilha no ecrã
    const geo = () => {
      const wide = w > 900;
      const R = (wide ? Math.min(w * 0.3, h * 0.46) : Math.min(w * 0.62, h * 0.42)) * (scene.zoom ?? 1);
      return { cx: wide ? w * 0.7 : w * 0.62, cy: wide ? h * 0.52 : h * 0.62, R };
    };
    const toLocal = (sx: number, sy: number) => {
      const g = geo();
      return { x: (sx - g.cx) / g.R, y: (sy - g.cy) / g.R };
    };

    const resize = () => {
      const rect = el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      cell = w > 900 ? 6 : 8;
      cols = Math.ceil(w / cell) + 1;
      rows = Math.ceil(h / cell) + 1;
      field = new Float32Array(cols * rows);
    };

    const draw = (now: number) => {
      const t = reduce ? 0 : (now - t0) / 1000;
      if (pointer && target) {
        pointer.x += (target.x - pointer.x) * 0.12;
        pointer.y += (target.y - pointer.y) * 0.12;
        pointer.strength = Math.min(1, pointer.strength + 0.05);
      } else if (pointer) {
        pointer.strength -= 0.03;
        if (pointer.strength <= 0) pointer = null;
      }

      const g = geo();
      let max = -Infinity, min = Infinity;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const v = height(scene, (i * cell - g.cx) / g.R, (j * cell - g.cy) / g.R, t, pointer);
          field[j * cols + i] = v;
          if (v > max) max = v;
          if (v < min) min = v;
        }
      }
      if (!pointer) sceneMax = max;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const lo = Math.ceil(min / STEP), hi = Math.floor(max / STEP);
      for (let k = lo; k <= hi; k++) {
        const level = k * STEP;
        const index = k % 5 === 0;
        if (level < 0) {
          // batimetria: linhas finas e claras, só algumas
          if (k % 2 !== 0 || level < -0.5) continue;
          ctx.strokeStyle = `rgba(131,172,212,${0.35 + level})`;
          ctx.lineWidth = 0.8;
        } else if (k === 0) {
          ctx.strokeStyle = "rgba(16,73,126,0.9)"; // linha de costa
          ctx.lineWidth = 1.6;
        } else {
          ctx.strokeStyle = index ? "rgba(25,103,174,0.85)" : "rgba(25,103,174,0.38)";
          ctx.lineWidth = index ? 1.25 : 0.75;
        }
        ctx.beginPath();
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = field[j * cols + i], b = field[j * cols + i + 1];
            const c = field[(j + 1) * cols + i + 1], d = field[(j + 1) * cols + i];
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
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 40) return; // ~25 fps chega para um relevo
      last = now;
      draw(now);
    };

    resize();
    draw(performance.now());
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    if (!reduce) raf = requestAnimationFrame(loop);

    const onMove = (ev: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const sx = ev.clientX - rect.left, sy = ev.clientY - rect.top;
      const l = toLocal(sx, sy);
      target = l;
      if (!pointer) pointer = { ...l, strength: 0 };
      const hv = height(scene, l.x, l.y, reduce ? 0 : (performance.now() - t0) / 1000, null);
      setReadout({ x: sx, y: sy, m: hv > 0 ? Math.round((hv / sceneMax) * scene.peakM) : -1 });
      if (reduce) draw(performance.now());
    };
    const onLeave = () => { target = null; setReadout(null); };
    const host = el.parentElement!;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [scene]);

  return (
    <>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
      {readout && (
        <div
          aria-hidden
          className="pointer-events-none absolute z-10 hidden -translate-y-full translate-x-3 rounded bg-white/90 px-2 py-1 font-mono text-xs text-ink shadow-sm ring-1 ring-line md:block"
          style={{ left: readout.x, top: readout.y - 6 }}
        >
          {readout.m >= 0 ? `${num(Math.min(readout.m, scene?.peakM ?? readout.m))} m` : en ? "sea" : "mar"}
        </div>
      )}
      {scene && (
        <p className="absolute bottom-4 right-5 z-10 hidden max-w-sm text-right text-xs text-ink-mute sm:block sm:right-8">
          {scene.name}, {en ? scene.coords.replace(/ O$/, " W") : scene.coords}. {en ? "Highest point" : "Ponto mais alto"}: {scene.peakName}, {num(scene.peakM)} m.
          <br />
          {en
            ? "Approximate relief, computed right now in your browser; move the cursor to measure the altitude."
            : "Relevo aproximado, calculado agora no seu browser; passe o cursor para medir a altitude."}
        </p>
      )}
    </>
  );
}
