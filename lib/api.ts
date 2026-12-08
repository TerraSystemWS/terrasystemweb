// Único ponto de acesso a dados do portal de clientes. Só para Server Components /
// Server Actions (usa next/headers).
//
// Dois modos:
//  - TERRA_API_URL vazio  → dados estáticos de lib/mock.ts (estado atual).
//  - TERRA_API_URL definido → core-api da Gossi; o módulo `terra` expõe os endpoints
//    descritos em docs/API.md. A sessão é o mesmo cookie do SSO Gossi.
//
// Tal como @gossi/api-client, uma falha de rede nunca rebenta a página: é tratada como
// "sem dados" e registada no servidor.
import { cookies } from "next/headers";
import { verifyToken } from "./local-auth";
import { mockDocuments, mockInvoices, mockProjects, mockSession, mockTickets } from "./mock";
import type { ClientDocument, Invoice, Project, Session, Ticket } from "./types";

export const API_URL = process.env.TERRA_API_URL?.replace(/\/$/, "") || "";
export const USING_MOCK = API_URL === "";

// Mesmo nome de cookie que o AuthController do core-api, para o proxy.ts
// funcionar igual nos dois modos.
export const ACCESS_COOKIE = "gossi_access_token";
export const REFRESH_COOKIE = "gossi_refresh_token";

async function backend<T>(path: string, fallback: T): Promise<T> {
  try {
    const cookieStore = await cookies();
    const res = await fetch(`${API_URL}${path}`, {
      headers: { Cookie: cookieStore.toString(), Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch (error) {
    console.error(`[terra-api] Falha ao contactar ${path}:`, error);
    return fallback;
  }
}

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  if (USING_MOCK) return verifyToken(token) === mockSession.userId ? mockSession : null;
  // GET /api/terra/me devolve UserDto + dados do cliente (nome, empresa).
  return backend<Session | null>("/api/terra/me", null);
}

export async function getProjects(): Promise<Project[]> {
  if (USING_MOCK) return mockProjects;
  return backend<Project[]>("/api/terra/projects", []);
}

export async function getProject(id: string): Promise<Project | null> {
  if (USING_MOCK) return mockProjects.find((p) => p.id === id) ?? null;
  return backend<Project | null>(`/api/terra/projects/${encodeURIComponent(id)}`, null);
}

// Só no modo demonstração: as faturas "pagas" na simulação de checkout ficam num
// cookie, para a demo mostrar o fluxo completo sem base de dados.
export const DEMO_PAID_COOKIE = "terra_demo_paid";

async function mockInvoicesWithPayments(): Promise<Invoice[]> {
  const paid = ((await cookies()).get(DEMO_PAID_COOKIE)?.value ?? "").split(",").filter(Boolean);
  return mockInvoices.map((i) =>
    paid.includes(String(i.id)) ? { ...i, status: "PAID", paidAt: new Date().toISOString().slice(0, 10) } : i,
  );
}

export async function getInvoices(): Promise<Invoice[]> {
  if (USING_MOCK) return mockInvoicesWithPayments();
  return backend<Invoice[]>("/api/terra/invoices", []);
}

export async function getInvoice(id: number): Promise<Invoice | null> {
  if (USING_MOCK) return (await mockInvoicesWithPayments()).find((i) => i.id === id) ?? null;
  return backend<Invoice | null>(`/api/terra/invoices/${id}`, null);
}

// Link de pagamento online. Com backend: o checkout do Pagu (Vinti4/SISP), que já
// existe no core-api e devolve o formulário HTML que redireciona para o gateway.
// Sem backend: uma página local que simula esse passo.
export function checkoutHref(invoice: Pick<Invoice, "id">): string {
  return USING_MOCK
    ? `/portal/faturas/${invoice.id}/pagar`
    : `${API_URL}/api/pagu/invoices/${invoice.id}/checkout`;
}

// ---------- Suporte ----------
export async function getTickets(): Promise<Ticket[]> {
  if (USING_MOCK) return [...mockTickets].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  return backend<Ticket[]>("/api/terra/tickets", []);
}

export async function getTicket(id: string): Promise<Ticket | null> {
  if (USING_MOCK) return mockTickets.find((t) => t.id === id) ?? null;
  return backend<Ticket | null>(`/api/terra/tickets/${encodeURIComponent(id)}`, null);
}

// ---------- Documentos ----------
export async function getDocuments(): Promise<ClientDocument[]> {
  if (USING_MOCK) return [...mockDocuments].sort((a, b) => b.date.localeCompare(a.date));
  return backend<ClientDocument[]>("/api/terra/documents", []);
}

// Com backend: o core-api devolve o ficheiro (ou um link temporário do S3/R2).
// Sem backend: uma rota local devolve um ficheiro de texto de exemplo.
export function documentHref(doc: Pick<ClientDocument, "id">): string {
  return USING_MOCK
    ? `/portal/documentos/${doc.id}/descarregar`
    : `${API_URL}/api/terra/documents/${encodeURIComponent(doc.id)}/download`;
}
