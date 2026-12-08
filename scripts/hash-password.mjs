// Gera o valor de TERRA_PORTAL_PASSWORD_HASH.
// Uso: node scripts/hash-password.mjs   (pede a palavra-passe sem a mostrar)
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
rl._writeToOutput = (s) => { if (!s.includes("\n") && !s.startsWith("Palavra")) return; rl.output.write(s); };
rl.question("Palavra-passe: ", (pw) => {
  rl.close();
  const salt = randomBytes(16);
  const hash = scryptSync(pw, salt, 32);
  console.log(`\nTERRA_PORTAL_PASSWORD_HASH=scrypt:${salt.toString("hex")}:${hash.toString("hex")}`);
});
