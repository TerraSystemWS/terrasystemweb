"use server";

import { API_URL, USING_MOCK } from "@/lib/api";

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
  const errors: NonNullable<ContactState>["errors"] = {};
  if (!data.name) errors.name = en ? "Write your name." : "Escreva o seu nome.";
  if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = en ? "Write a valid email address, for example name@company.com." : "Escreva um endereço de correio válido, por exemplo nome@empresa.cv.";
  if (data.message.length < 10) errors.message = en ? "Describe your request in at least one sentence." : "Descreva o pedido em pelo menos uma frase.";
  if (data.name.length > 200 || data.organization.length > 200 || data.message.length > 5000) errors.message = en ? "The message is too long." : "A mensagem é demasiado longa.";
  if (Object.keys(errors).length) return { ok: false, message: en ? "Fix the highlighted fields." : "Corrija os campos assinalados.", errors };

  if (USING_MOCK) {
    // Sem backend: regista no servidor. Com o módulo terra: POST /api/terra/contact.
    console.info("[contacto]", data);
  } else {
    try {
      const res = await fetch(`${API_URL}/api/terra/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch (e) {
      console.error("[contacto] envio falhou", e);
      return { ok: false, message: en ? "The message was not sent. Try again or write to comercial@terrasystem.cv." : "A mensagem não foi enviada. Tente de novo ou escreva para comercial@terrasystem.cv." };
    }
  }
  return {
    ok: true,
    message: en ? `Message sent. We'll reply to ${data.email} within two working days.` : `Mensagem enviada. Respondemos para ${data.email} em até dois dias úteis.`,
  };
}
