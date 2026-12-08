import Link from "next/link";
import { date, dateTime } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { incidents, STATUS_IS_DEMO, statusWindow, type DayState } from "@/lib/status";

const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const enDate = (iso: string) => {
  const d = new Date(iso);
  return `${d.getUTCDate()} ${MONTHS_EN[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
const enDateTime = (iso: string) => {
  const d = new Date(new Date(iso).getTime() - 3_600_000); // hora de Cabo Verde
  return `${d.getUTCDate()} ${MONTHS_EN[d.getUTCMonth()]}, ${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
};

const t = {
  pt: {
    title: "Estado dos sistemas",
    lead: "Disponibilidade dos serviços que a TerraSystem aloja e mantém, nos últimos 90 dias. Os níveis de serviço de cada cliente estão no respetivo contrato e na área de cliente.",
    allOk: "Todos os sistemas a funcionar",
    checked: "Atualizado a",
    demo: "Página em preparação: os valores e incidentes abaixo são ilustrativos até a monitorização ficar ligada a esta página.",
    days: "90 dias",
    today: "hoje",
    uptime: "disponível",
    legend: { ok: "Sem falhas", degradado: "Degradado", falha: "Indisponível" },
    incidents: "Incidentes recentes",
    noIncidents: "Sem incidentes nos últimos 90 dias.",
    duration: "Duração",
    support: "Cliente com contrato de manutenção? Para comunicar um problema use",
    supportLink: "o suporte na área de cliente",
    date,
    dateTime,
  },
  en: {
    title: "System status",
    lead: "Availability of the services TerraSystem hosts and maintains over the last 90 days. Each client's service levels are set in their contract and shown in the client area.",
    allOk: "All systems operational",
    checked: "Updated",
    demo: "Page in preparation: the figures and incidents below are illustrative until monitoring is connected to this page.",
    days: "90 days",
    today: "today",
    uptime: "uptime",
    legend: { ok: "No issues", degradado: "Degraded", falha: "Down" },
    incidents: "Recent incidents",
    noIncidents: "No incidents in the last 90 days.",
    duration: "Duration",
    support: "Client with a maintenance contract? To report a problem use",
    supportLink: "support in the client area",
    date: enDate,
    dateTime: enDateTime,
  },
};

const dayClass: Record<DayState, string> = {
  ok: "h-full bg-[#2f8f6b]",
  degradado: "h-3/4 bg-[#c98a1b]",
  falha: "h-full bg-bad",
};

function minutes(a: string, b: string) {
  const m = Math.round((new Date(b).getTime() - new Date(a).getTime()) / 60_000);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`;
}

export function StatusPage({ locale }: { locale: Locale }) {
  const s = t[locale];
  const now = new Date();
  const rows = statusWindow(90, now);
  const fmt = (n: number) => (locale === "pt" ? n.toFixed(2).replace(".", ",") : n.toFixed(2));
  const recent = incidents.filter((i) => new Date(i.end).getTime() > rows[0].start).sort((a, b) => b.start.localeCompare(a.start));

  return (
    <div className="mx-auto max-w-[64rem] px-5 py-20 sm:px-8 md:py-28">
      <h1 className="font-display text-display font-semibold">{s.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{s.lead}</p>

      {STATUS_IS_DEMO && (
        <p className="mt-8 rounded-xl border border-warn/30 bg-warn-bg px-4 py-3 text-sm text-warn">{s.demo}</p>
      )}

      <div role="status" className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ok-bg px-6 py-5">
        <p className="flex items-center gap-3 font-display text-xl font-semibold text-ok">
          <span aria-hidden className="size-3 rounded-full bg-ok shadow-[0_0_0_4px_rgba(36,120,90,0.18)]" />
          {s.allOk}
        </p>
        <p className="text-sm text-ok">{s.checked} {s.dateTime(now.toISOString())}</p>
      </div>

      <ul className="mt-10 divide-y divide-line rounded-2xl border border-line bg-white">
        {rows.map((r) => {
          const bad = r.states.filter((x) => x !== "ok").length;
          return (
            <li key={r.id} className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="font-sans text-base font-medium">{r.name[locale]}</h2>
                  <p className="text-sm text-ink-mute">{r.detail[locale]}</p>
                </div>
                <p className="text-sm tabular-nums text-ink-soft">{fmt(r.uptime)}% {s.uptime}</p>
              </div>
              <div
                role="img"
                aria-label={`${s.days}: ${90 - bad} ${s.legend.ok.toLowerCase()}, ${bad} ${s.legend.degradado.toLowerCase()} / ${s.legend.falha.toLowerCase()}`}
                className="mt-4 flex h-9 items-end gap-[2px]"
              >
                {r.states.map((st, i) => (
                  <span
                    key={i}
                    title={`${s.date(new Date(r.start + i * 86_400_000).toISOString().slice(0, 10))}: ${s.legend[st]}`}
                    className={`flex-1 rounded-[2px] ${dayClass[st]}`}
                  />
                ))}
              </div>
              <div className="mt-1.5 flex justify-between text-xs text-ink-mute">
                <span>{s.days}</span>
                <span>{s.today}</span>
              </div>
            </li>
          );
        })}
      </ul>

      <ul className="mt-4 flex flex-wrap gap-5 text-sm text-ink-mute" aria-label="Legenda">
        {(Object.keys(dayClass) as DayState[]).map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span aria-hidden className={`inline-block h-3 w-1.5 rounded-[2px] ${dayClass[k].replace(/h-\S+/, "")}`} />
            {s.legend[k]}
          </li>
        ))}
      </ul>

      <section aria-labelledby="incidentes" className="mt-20">
        <h2 id="incidentes" className="font-display text-3xl font-semibold">{s.incidents}</h2>
        {recent.length ? (
          <ol className="mt-8 space-y-8">
            {recent.map((i) => {
              const comp = rows.find((r) => r.id === i.component)!;
              return (
                <li key={i.id} className="border-t border-line pt-6">
                  <p className="text-sm text-ink-mute">
                    <time dateTime={i.start}>{s.dateTime(i.start)}</time>, {comp.name[locale]}
                  </p>
                  <h3 className="mt-1 flex flex-wrap items-center gap-3 font-display text-xl font-semibold">
                    {i.title[locale]}
                    <span className={`rounded-full px-2.5 py-0.5 font-sans text-xs font-medium ${i.severity === "falha" ? "bg-bad-bg text-bad" : "bg-warn-bg text-warn"}`}>
                      {s.legend[i.severity]}
                    </span>
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-ink-soft">{i.summary[locale]}</p>
                  <p className="mt-2 text-sm text-ink-mute">{s.duration}: {minutes(i.start, i.end)}</p>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="mt-6 text-ink-soft">{s.noIncidents}</p>
        )}
      </section>

      <p className="mt-16 border-t border-line pt-6 text-ink-soft">
        {s.support} <Link href="/portal/suporte" className="text-brand hover:underline">{s.supportLink}</Link>.
      </p>
    </div>
  );
}
