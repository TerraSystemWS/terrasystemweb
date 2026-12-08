"use server";

import { headers } from "next/headers";
import { API_URL, USING_MOCK } from "@/lib/api";
import { MAIL_ENABLED, sendMail } from "@/lib/mail";

const TOPICS: Record<string, string> = {
  novo: "Novo projeto",
  manutencao: "Manutenção de um sistema existente",
  ia: "Inteligência artificial",
  correio: "Correio com domínio próprio",
  outro: "Outro",
};

// Limite por IP, em memória: trava envios em série de robôs simples.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

export type ContactState = { ok: boolean; message: string; errors?: Partial<Record<"name" | "email" | "message", string>> } | null;

export async function sendContact(_: ContactState, form: FormData): Promise<ContactState> {
  const data = {
    name: String(form.get("name") ?? "").trim(),
    email: String(form.get("email") ?? "").trim(),
    organization: String(form.get("organization") ?? "").trim(),
    topic: String(form.get("topic") ?? ""),
    message: String(form.get("message") ?? "").trim(),
  };

  const en = form.get("locale") === "en";
  const sent = {
    ok: true,
    message: en ? `Message sent. We'll reply to ${data.email} within two working days.` : `Mensagem enviada. Respondemos para ${data.email} em até dois dias úteis.`,
  };
  const failed = { ok: false, message: en ? "The message was not sent. Try again or write to terra.systemltd@gmail.com." : "A mensagem não foi enviada. Tente de novo ou escreva para terra.systemltd@gmail.com." };

  // Campo escondido que só os robôs preenchem: finge sucesso e não envia nada.
  if (String(form.get("website") ?? "")) return sent;
  const errors: NonNullable<ContactState>["errors"] = {};
  if (!data.name) errors.name = en ? "Write your name." : "Escreva o seu nome.";
  if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = en ? "Write a valid email address, for example name@company.com." : "Escreva um endereço de correio válido, por exemplo nome@empresa.cv.";
  if (data.message.length < 10) errors.message = en ? "Describe your request in at least one sentence." : "Descreva o pedido em pelo menos uma frase.";
  if (data.name.length > 200 || data.organization.length > 200 || data.message.length > 5000) errors.message = en ? "The message is too long." : "A mensagem é demasiado longa.";
  if (Object.keys(errors).length) return { ok: false, message: en ? "Fix the highlighted fields." : "Corrija os campos assinalados.", errors };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return { ok: false, message: en ? "Too many messages in a row. Write to terra.systemltd@gmail.com." : "Muitas mensagens seguidas. Escreva para terra.systemltd@gmail.com." };
  }

  try {
    if (MAIL_ENABLED) {
      await sendMail({
        subject: `[Site] ${TOPICS[data.topic] ?? "Contacto"}: ${oneLine(data.name)}${data.organization ? `, ${oneLine(data.organization)}` : ""}`,
        replyTo: { name: oneLine(data.name), address: data.email },
        text: [
          `Nome: ${data.name}`,
          `Correio: ${data.email}`,
          `Instituição: ${data.organization || "-"}`,
          `Assunto: ${TOPICS[data.topic] ?? data.topic}`,
          `Língua do site: ${en ? "inglês" : "português"}`,
          "",
          data.message,
          "",
          "Responda a este email para responder diretamente ao remetente.",
        ].join("\n"),
      });
    } else if (!USING_MOCK) {
      const res = await fetch(`${API_URL}/api/terra/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
    } else {
      // Sem correio nem backend configurados. Em desenvolvimento finge o envio;
      // em produção avisa o visitante, para nenhuma mensagem se perder em silêncio.
      console.warn("[contacto] SMTP não configurado; mensagem não enviada", { topic: data.topic, chars: data.message.length });
      if (process.env.NODE_ENV === "production") return failed;
    }
  } catch (e) {
    console.error("[contacto] envio falhou", e instanceof Error ? e.message : e);
    return failed;
  }
  return sent;
}
