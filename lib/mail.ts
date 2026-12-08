// Envio de correio por SMTP (por agora a conta Google da TerraSystem).
// Variáveis: SMTP_USER e SMTP_PASS (palavra-passe de aplicação da Google),
// opcionais SMTP_HOST (smtp.gmail.com), SMTP_PORT (465) e CONTACT_TO (terra.systemltd@gmail.com).
import nodemailer from "nodemailer";

export const MAIL_ENABLED = !!(process.env.SMTP_USER && process.env.SMTP_PASS);
export const CONTACT_TO = process.env.CONTACT_TO || "terra.systemltd@gmail.com";

let transport: ReturnType<typeof nodemailer.createTransport> | null = null;

function smtp() {
  const port = Number(process.env.SMTP_PORT || 465);
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transport;
}

export async function sendMail(msg: { subject: string; text: string; replyTo?: { name: string; address: string } }) {
  // O Gmail só aceita enviar com a própria conta como remetente.
  await smtp().sendMail({
    from: { name: "Site TerraSystem", address: process.env.SMTP_USER! },
    to: CONTACT_TO,
    replyTo: msg.replyTo,
    subject: msg.subject,
    text: msg.text,
    signal: AbortSignal.timeout(15_000),
  });
}
