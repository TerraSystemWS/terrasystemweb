// Autenticação local, usada enquanto o módulo `terra` do core-api não existe.
// Só para o servidor: nada daqui chega ao browser.
//
// Nenhuma credencial está no código. Vêm de variáveis de ambiente:
//   TERRA_PORTAL_EMAIL          — email de acesso
//   TERRA_PORTAL_PASSWORD_HASH  — scrypt:<sal hex>:<hash hex>  (gerar: node scripts/hash-password.mjs)
//   TERRA_SESSION_SECRET        — segredo para assinar o cookie de sessão (≥ 32 caracteres)
// Sem elas, o login local fica desligado.
import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";

const EMAIL = process.env.TERRA_PORTAL_EMAIL?.trim().toLowerCase() ?? "";
const HASH = process.env.TERRA_PORTAL_PASSWORD_HASH ?? "";
const SECRET = process.env.TERRA_SESSION_SECRET ?? "";

export const LOCAL_AUTH_CONFIGURED = EMAIL !== "" && HASH.startsWith("scrypt:") && SECRET.length >= 32;

function safeEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b);
}

export function checkCredentials(email: string, password: string): boolean {
  if (!LOCAL_AUTH_CONFIGURED) return false;
  const [, saltHex, hashHex] = HASH.split(":");
  const expected = Buffer.from(hashHex, "hex");
  const actual = scryptSync(password, Buffer.from(saltHex, "hex"), expected.length);
  // compara sempre a palavra-passe, mesmo com email errado, para o tempo de resposta não revelar qual falhou
  const passOk = safeEqual(actual, expected);
  const emailOk = safeEqual(Buffer.from(email.trim().toLowerCase()), Buffer.from(EMAIL));
  return passOk && emailOk;
}

const sign = (payload: string) => createHmac("sha256", SECRET).update(payload).digest("base64url");

// Token: <userId>.<expira em segundos epoch>.<assinatura>
export function issueToken(userId: string, ttlSeconds: number): string {
  const payload = `${userId}.${Math.floor(Date.now() / 1000) + ttlSeconds}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyToken(token: string): string | null {
  if (!LOCAL_AUTH_CONFIGURED) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [userId, exp, sig] = parts;
  if (!safeEqual(Buffer.from(sig), Buffer.from(sign(`${userId}.${exp}`)))) return null;
  if (Number(exp) * 1000 < Date.now()) return null;
  return userId;
}
