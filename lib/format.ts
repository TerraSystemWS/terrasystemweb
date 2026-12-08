import type { InvoiceStatus, ProjectStatus } from "./types";

// Escudo cabo-verdiano no formato local: 25 000$00
export function escudos(value: number): string {
  const [int, dec] = value.toFixed(2).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped}$${dec}`;
}

// Formatação manual para o resultado ser igual no servidor e no browser
// (o ICU de cada ambiente formata "pt-PT" de maneiras diferentes).
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const CV_OFFSET_MS = -1 * 3_600_000; // Cabo Verde: UTC−1, sem hora de verão

function parts(iso: string) {
  // Datas sem hora (AAAA-MM-DD) são dias de calendário: não aplicar fuso.
  const d = iso.length === 10 ? new Date(`${iso}T12:00:00Z`) : new Date(new Date(iso).getTime() + CV_OFFSET_MS);
  return { d: d.getUTCDate(), m: MONTHS[d.getUTCMonth()], y: d.getUTCFullYear(), hh: String(d.getUTCHours()).padStart(2, "0"), mm: String(d.getUTCMinutes()).padStart(2, "0") };
}

export const date = (iso: string) => {
  const p = parts(iso);
  return `${p.d} ${p.m} ${p.y}`;
}
export const dateTime = (iso: string) => {
  const p = parts(iso);
  return `${p.d} ${p.m}, ${p.hh}:${p.mm}`;
};

export const projectStatus: Record<ProjectStatus, { label: string; tone: Tone }> = {
  PROPOSTA: { label: "Proposta", tone: "neutral" },
  EM_CURSO: { label: "Em desenvolvimento", tone: "brand" },
  EM_REVISAO: { label: "Em revisão por si", tone: "warn" },
  ENTREGUE: { label: "Entregue", tone: "ok" },
  MANUTENCAO: { label: "Em manutenção", tone: "ok" },
  PAUSADO: { label: "Pausado", tone: "neutral" },
};

export const invoiceStatus: Record<InvoiceStatus, { label: string; tone: Tone }> = {
  PENDING: { label: "Por pagar", tone: "warn" },
  PAID: { label: "Paga", tone: "ok" },
  FAILED: { label: "Pagamento falhou", tone: "bad" },
  CANCELLED: { label: "Anulada", tone: "neutral" },
};

export type Tone = "neutral" | "brand" | "ok" | "warn" | "bad";

export const toneClass: Record<Tone, string> = {
  neutral: "bg-paper-deep text-ink-soft",
  brand: "bg-mist/60 text-brand-deep",
  ok: "bg-ok-bg text-ok",
  warn: "bg-warn-bg text-warn",
  bad: "bg-bad-bg text-bad",
};

// Uma fatura é "a pagar" se estiver pendente ou se o último pagamento falhou.
export const isPayable = (s: InvoiceStatus) => s === "PENDING" || s === "FAILED";

export function daysUntil(iso: string, now = new Date()): number {
  const ms = new Date(iso + (iso.length === 10 ? "T23:59:59" : "")).getTime() - now.getTime();
  return Math.ceil(ms / 86_400_000);
}
