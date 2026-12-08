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

  const errors: NonNullable<ContactState>["errors"] = {};
  if (!data.name) errors.name = "Escreva o seu nome.";
  if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = "Escreva um endereço de correio válido, por exemplo nome@empresa.cv.";
  if (data.message.length < 10) errors.message = "Descreva o pedido em pelo menos uma frase.";
  if (Object.keys(errors).length) return { ok: false, message: "Corrija os campos assinalados.", errors };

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
      return { ok: false, message: "A mensagem não foi enviada. Tente de novo ou escreva para comercial@terrasystem.cv." };
    }
  }
  return { ok: true, message: `Mensagem enviada. Respondemos para ${data.email} em até dois dias úteis.` };
}
