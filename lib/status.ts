// Estado dos sistemas geridos pela TerraSystem (página pública /estado).
// Por agora são dados estáticos e ilustrativos; quando a monitorização (Uptime Kuma)
// estiver exposta pelo core-api, getStatus() passa a ler GET /api/terra/status.

export const STATUS_IS_DEMO = true;

export type ComponentId = "site" | "portal" | "api" | "pagamentos" | "correio" | "backups";
export type Severity = "degradado" | "falha";

export type Incident = {
  id: string;
  component: ComponentId;
  severity: Severity;
  start: string; // ISO datetime
  end: string;
  title: { pt: string; en: string };
  summary: { pt: string; en: string };
};

export const components: { id: ComponentId; name: { pt: string; en: string }; detail: { pt: string; en: string } }[] = [
  { id: "site", name: { pt: "Site terrasystem.cv", en: "terrasystem.cv website" }, detail: { pt: "Páginas públicas e assistente", en: "Public pages and assistant" } },
  { id: "portal", name: { pt: "Área de cliente", en: "Client area" }, detail: { pt: "Projetos, faturas, suporte e documentos", en: "Projects, invoices, support and documents" } },
  { id: "api", name: { pt: "API e painéis de gestão", en: "API and admin panels" }, detail: { pt: "Backends dos sistemas de clientes", en: "Back ends of client systems" } },
  { id: "pagamentos", name: { pt: "Pagamentos online", en: "Online payments" }, detail: { pt: "Checkout Vinti4 das faturas", en: "Vinti4 invoice checkout" } },
  { id: "correio", name: { pt: "Correio TerraSystem", en: "TerraSystem mail" }, detail: { pt: "Servidor de correio gerido", en: "Managed mail server" } },
  { id: "backups", name: { pt: "Backups", en: "Backups" }, detail: { pt: "Cópias diárias fora do servidor", en: "Daily off-site copies" } },
];

export const incidents: Incident[] = [
  {
    id: "2026-11-26-correio",
    component: "correio",
    severity: "degradado",
    start: "2026-11-26T14:10:00Z",
    end: "2026-11-26T16:25:00Z",
    title: { pt: "Atraso na entrega de correio para alguns domínios", en: "Delayed mail delivery to some domains" },
    summary: {
      pt: "Mensagens para dois fornecedores externos ficaram em fila até 2 h. Corrigido o registo DNS reverso do segundo endereço IP; nenhuma mensagem se perdeu.",
      en: "Messages to two external providers were queued for up to 2 h. The reverse DNS record of the second IP address was fixed; no message was lost.",
    },
  },
  {
    id: "2026-10-30-portal",
    component: "portal",
    severity: "degradado",
    start: "2026-10-30T09:05:00Z",
    end: "2026-10-30T09:40:00Z",
    title: { pt: "Área de cliente lenta", en: "Slow client area" },
    summary: {
      pt: "A lista de faturas demorou até 8 segundos a abrir. Foi criado um índice em falta na base de dados.",
      en: "The invoice list took up to 8 seconds to load. A missing database index was added.",
    },
  },
  {
    id: "2026-10-04-api",
    component: "api",
    severity: "falha",
    start: "2026-10-04T22:00:00Z",
    end: "2026-10-04T22:18:00Z",
    title: { pt: "Interrupção durante atualização", en: "Outage during an upgrade" },
    summary: {
      pt: "A atualização de segurança do servidor reiniciou a API antes do previsto: 18 minutos sem resposta, fora do horário de expediente.",
      en: "A server security upgrade restarted the API earlier than planned: 18 minutes without response, outside office hours.",
    },
  },
];

export type DayState = "ok" | Severity;

const DAY = 86_400_000;

export function statusWindow(days = 90, now = new Date()) {
  const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) + DAY;
  const start = end - days * DAY;
  return components.map((c) => {
    const own = incidents.filter((i) => i.component === c.id);
    const states: DayState[] = Array.from({ length: days }, (_, d) => {
      const from = start + d * DAY, to = from + DAY;
      const hits = own.filter((i) => new Date(i.start).getTime() < to && new Date(i.end).getTime() > from);
      return hits.some((i) => i.severity === "falha") ? "falha" : hits.length ? "degradado" : "ok";
    });
    // Só a indisponibilidade total conta para a percentagem; degradação não.
    const downMs = own
      .filter((i) => i.severity === "falha" && new Date(i.end).getTime() > start)
      .reduce((s, i) => s + (new Date(i.end).getTime() - Math.max(start, new Date(i.start).getTime())), 0);
    const uptime = 100 - (downMs / (days * DAY)) * 100;
    return { ...c, states, uptime, start };
  });
}
