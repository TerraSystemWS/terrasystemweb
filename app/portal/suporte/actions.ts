"use server";

import { cookies } from "next/headers";
import { API_URL, getSession, USING_MOCK } from "@/lib/api";
import type { TicketPriority } from "@/lib/types";

export type TicketFormState =
  | { ok: true; message: string }
  | { ok: false; message: string; errors?: Partial<Record<"projectId" | "subject" | "text", string>>; values?: Record<string, string> }
  | null;

const PRIORITIES: TicketPriority[] = ["BAIXA", "MEDIA", "ALTA", "CRITICA"];

async function post(path: string, body: unknown): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: (await cookies()).toString() },
      body: JSON.stringify(body),
    });
    return res.ok;
  } catch (e) {
    console.error(`[suporte] ${path} falhou`, e);
    return false;
  }
}

export async function createTicket(_: TicketFormState, form: FormData): Promise<TicketFormState> {
  if (!(await getSession())) return { ok: false, message: "A sessão terminou. Entre de novo para enviar o pedido." };
  const values = {
    projectId: String(form.get("projectId") ?? ""),
    priority: String(form.get("priority") ?? "MEDIA"),
    subject: String(form.get("subject") ?? "").trim(),
    text: String(form.get("text") ?? "").trim(),
  };
  const errors: Partial<Record<"projectId" | "subject" | "text", string>> = {};
  if (!values.projectId) errors.projectId = "Escolha o projeto.";
  if (values.subject.length < 5) errors.subject = "Resuma o problema numa frase.";
  if (values.text.length < 15) errors.text = "Descreva o que aconteceu, quando e o que esperava que acontecesse.";
  if (!PRIORITIES.includes(values.priority as TicketPriority)) values.priority = "MEDIA";
  if (Object.keys(errors).length) return { ok: false, message: "Corrija os campos assinalados.", errors, values };

  if (USING_MOCK) {
    console.info("[suporte] novo pedido (demonstração)", values);
    return { ok: true, message: "Pedido registado na demonstração. Com o sistema ligado, recebe o número do pedido por correio e a equipa é avisada de imediato." };
  }
  if (!(await post("/api/terra/tickets", values))) {
    return { ok: false, message: "O pedido não foi enviado. Tente de novo ou escreva para terra.systemltd@gmail.com.", values };
  }
  return { ok: true, message: "Pedido enviado. Recebe a confirmação e o número do pedido por correio eletrónico." };
}

export async function replyTicket(_: TicketFormState, form: FormData): Promise<TicketFormState> {
  if (!(await getSession())) return { ok: false, message: "A sessão terminou. Entre de novo para responder." };
  const id = String(form.get("ticketId") ?? "");
  const text = String(form.get("text") ?? "").trim();
  if (text.length < 2) return { ok: false, message: "Escreva a resposta antes de enviar.", errors: { text: "Escreva a resposta antes de enviar." } };

  if (USING_MOCK) {
    console.info("[suporte] resposta (demonstração)", { id, text });
    return { ok: true, message: "Resposta registada na demonstração. Com o sistema ligado, aparece no histórico e a equipa é avisada." };
  }
  if (!(await post(`/api/terra/tickets/${encodeURIComponent(id)}/messages`, { text }))) {
    return { ok: false, message: "A resposta não foi enviada. Tente de novo.", values: { text } };
  }
  return { ok: true, message: "Resposta enviada." };
}
