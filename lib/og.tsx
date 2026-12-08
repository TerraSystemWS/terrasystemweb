// Imagem de partilha (WhatsApp, LinkedIn, X…): fundo noturno com as isolinhas do
// rodapé e o logótipo. Gerada no build por next/og.
import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

function contours(): string[] {
  const W = 1200, H = 630, lines = 16, steps = 120;
  return Array.from({ length: lines }, (_, k) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * W;
      const t = x / W;
      const hill = 260 * Math.exp(-((t - 0.78) ** 2) / 0.02) * (1 - k / (lines + 2));
      const y = 250 + k * 26 - hill + Math.sin(t * 8 + k * 0.7) * 8;
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${Math.min(H + 10, y).toFixed(1)}`;
    }
    return d;
  });
}

export function ogImage(title: string, subtitle: string) {
  const logo = `data:image/png;base64,${fs.readFileSync(path.join(process.cwd(), "public", "logo.png")).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a1b2b", padding: 72, position: "relative" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          {contours().map((d, i) => (
            <path key={i} d={d} fill="none" stroke={i % 5 === 0 ? "#1967ae" : "#1d3650"} strokeWidth={i % 5 === 0 ? 2.2 : 1.4} />
          ))}
        </svg>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og só aceita <img> */}
          <img src={logo} width={64} height={64} alt="" style={{ borderRadius: 12, background: "#f5f7fa", padding: 6 }} />
          <span style={{ fontSize: 44, fontWeight: 700, color: "white", letterSpacing: -1.5 }}>TerraSystem</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
          <span style={{ fontSize: 68, fontWeight: 700, color: "white", lineHeight: 1.02, letterSpacing: -2.5 }}>{title}</span>
          <span style={{ marginTop: 24, fontSize: 28, color: "#83acd4", lineHeight: 1.35 }}>{subtitle}</span>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
