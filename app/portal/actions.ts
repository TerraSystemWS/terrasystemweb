"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACCESS_COOKIE, API_URL, DEMO_PAID_COOKIE, REFRESH_COOKIE, USING_MOCK } from "@/lib/api";
import { LOCAL_AUTH_CONFIGURED, checkCredentials, issueToken } from "@/lib/local-auth";
import { mockSession } from "@/lib/mock";

export type LoginState = { error: string; email?: string } | null;

const cookieBase = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

// Aceita só caminhos internos do portal como destino depois do login.
function safeNext(raw: FormDataEntryValue | null): string {
  const next = typeof raw === "string" ? raw : "";
  return next.startsWith("/portal") && !next.startsWith("//") ? next : "/portal";
}

export async function login(_: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Escreva o correio eletrónico e a palavra-passe.", email };

  const jar = await cookies();
  if (USING_MOCK) {
    if (!LOCAL_AUTH_CONFIGURED) {
      console.error("[login] TERRA_PORTAL_EMAIL / TERRA_PORTAL_PASSWORD_HASH / TERRA_SESSION_SECRET em falta");
      return { error: "A área de cliente está temporariamente indisponível. Escreva para terra.systemltd@gmail.com.", email };
    }
    if (!checkCredentials(email, password)) {
      await new Promise((r) => setTimeout(r, 600)); // trava tentativas em série
      return { error: "Correio ou palavra-passe incorretos. Verifique os dados ou peça um novo acesso.", email };
    }
    const ttl = 60 * 60 * 8;
    jar.set(ACCESS_COOKIE, issueToken(mockSession.userId, ttl), { ...cookieBase, maxAge: ttl });
  } else {
    // Mesmo endpoint do SSO Gossi. O core-api responde com Set-Cookie; reaplicamos os
    // cookies no domínio deste site (o core-api pode estar noutro domínio).
    let res: Response;
    try {
      res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        cache: "no-store",
      });
    } catch {
      return { error: "O serviço de autenticação não respondeu. Tente de novo dentro de alguns minutos.", email };
    }
    if (res.status === 401 || res.status === 400) return { error: "Correio ou palavra-passe incorretos. Verifique os dados ou peça um novo acesso.", email };
    if (!res.ok) return { error: "O serviço de autenticação devolveu um erro. Tente de novo dentro de alguns minutos.", email };
    for (const raw of res.headers.getSetCookie()) {
      const [pair, ...attrs] = raw.split(";");
      const eq = pair.indexOf("=");
      const name = pair.slice(0, eq).trim();
      if (name !== ACCESS_COOKIE && name !== REFRESH_COOKIE) continue;
      const maxAge = Number(attrs.map((a) => a.trim()).find((a) => /^max-age=/i.test(a))?.split("=")[1]);
      jar.set(name, pair.slice(eq + 1).trim(), { ...cookieBase, ...(Number.isFinite(maxAge) ? { maxAge } : {}) });
    }
  }
  redirect(safeNext(form.get("next")) as never);
}

export async function logout() {
  const jar = await cookies();
  if (!USING_MOCK) {
    await fetch(`${API_URL}/api/auth/logout`, { method: "POST", headers: { Cookie: jar.toString() } }).catch(() => {});
  }
  jar.delete(ACCESS_COOKIE);
  jar.delete(REFRESH_COOKIE);
  jar.delete(DEMO_PAID_COOKIE);
  redirect("/entrar");
}

// Só modo demonstração: simula a resposta do Vinti4 a uma fatura.
export async function simulatePayment(form: FormData) {
  const id = String(form.get("id") ?? "");
  const outcome = String(form.get("outcome") ?? "");
  if (!USING_MOCK || !/^\d+$/.test(id)) redirect("/portal/faturas");
  if (outcome === "approved") {
    const jar = await cookies();
    const paid = new Set((jar.get(DEMO_PAID_COOKIE)?.value ?? "").split(",").filter(Boolean));
    paid.add(id);
    jar.set(DEMO_PAID_COOKIE, [...paid].join(","), { ...cookieBase, maxAge: 60 * 60 * 8 });
    redirect(`/portal/faturas/${id}?pagamento=aprovado` as never);
  }
  redirect(`/portal/faturas/${id}?pagamento=cancelado` as never);
}
