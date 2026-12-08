// Assistente "Pergunte à TerraSystem": responde com base no arquivo técnico.
// Dois fornecedores, à escolha com TERRA_ASSISTANT_PROVIDER:
//   gemini (por omissão) precisa de GEMINI_API_KEY; modelo em TERRA_GEMINI_MODEL
//   claude precisa de ANTHROPIC_API_KEY; modelo em TERRA_CLAUDE_MODEL
// Sem a chave do fornecedor escolhido, devolve os documentos mais relevantes do
// arquivo (pesquisa local), para a página funcionar na mesma.
import { corpus } from "./arquivo";
import type { Locale } from "./i18n";

export type Provider = "gemini" | "claude";

export const ASSISTANT_PROVIDER: Provider = process.env.TERRA_ASSISTANT_PROVIDER?.trim().toLowerCase() === "claude" ? "claude" : "gemini";

export const MODELS: Record<Provider, string> = {
  gemini: process.env.TERRA_GEMINI_MODEL || "gemini-3.8-flash",
  claude: process.env.TERRA_CLAUDE_MODEL || "claude-opus-5-5",
};

export const ASSISTANT_ENABLED = ASSISTANT_PROVIDER === "claude" ? !!process.env.ANTHROPIC_API_KEY : !!process.env.GEMINI_API_KEY;

// Para os textos da página: que modelo está a responder.
export const PROVIDER_LABEL: Record<Provider, { pt: string; en: string }> = {
  gemini: { pt: "Gemini, o modelo de IA da Google", en: "Gemini, Google's AI model" },
  claude: { pt: "Claude, o modelo de IA da Anthropic", en: "Claude, Anthropic's AI model" },
};

export const LIMITS = { question: 600, turns: 6, turnChars: 2000, maxTokens: 1500, maxTokensGemini: 4096 };

let systemCache: string | null = null;

// Estável entre pedidos (sem datas nem ids) para a cache de prompts funcionar.
export function systemPrompt(): string {
  if (systemCache) return systemCache;
  const docs = corpus()
    .map((d) => `<documento caminho="/arquivo/${d.slug}" titulo="${d.title}">\n${d.summary}\n\n${d.body}\n</documento>`)
    .join("\n\n");
  systemCache = `És o assistente do site da TerraSystem — Soluções Informáticas, Lda, uma empresa de engenharia de software na Praia, Cabo Verde. Respondes a visitantes do site: potenciais clientes, clientes atuais, parceiros e candidatos.

Como responder:
- Usa apenas a informação dos documentos abaixo e os dados da empresa. Se a resposta não estiver lá, diz que não tens essa informação e sugere escrever para terra.systemltd@gmail.com. Não inventes clientes, preços, prazos nem tecnologias.
- Responde na língua da pergunta (português de Portugal/Cabo Verde ou inglês). Em português, trata o visitante por "você" ou sem pronome ("Pode consultar…"), nunca por "tu". Sê direto: 1 a 3 parágrafos curtos ou uma lista curta. Sem cabeçalhos.
- Preços e prazos dos documentos são indicativos: diz que a proposta final depende do levantamento.
- Quando citares um documento, liga-o em markdown com o caminho dele, por exemplo [Prémio Nacional de Publicidade](/arquivo/plataformas/pnp).
- Para pedidos de proposta, aponta para a página de contacto (/contacto, ou /en/contact em inglês). Para problemas num sistema de um cliente, aponta para o suporte na área de cliente (/portal/suporte).
- Não peças nem aceites dados pessoais, palavras-passe ou dados de pagamento. Recusa com simpatia pedidos que nada têm a ver com a TerraSystem e os seus serviços.

Dados da empresa: TerraSystem — Soluções Informáticas, Sociedade Unipessoal, Lda; NIF 282670009; sede em Fazenda, Rua Caixa Económica, Praia; correio terra.systemltd@gmail.com. Áreas: software à medida, inteligência artificial aplicada (incluindo assistentes com Claude ou Gemini), cloud e operações, sistemas para instituições (Koha, candidaturas, pagamentos Vinti4), correio com domínio próprio (Zoho Mail ou servidor gerido pela TerraSystem) e um laboratório de robótica e sistemas embebidos.

<documentos>
${docs}
</documentos>`;
  return systemCache;
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const STOP = new Set("a o as os de da do das dos e em no na nos nas um uma para por com que se ou the of and to in for on is are what how do does you your quanto qual quais como".split(" "));

// Sem modelo de IA: pontua os documentos pelas palavras da pergunta e devolve os melhores.
export function localAnswer(question: string, locale: Locale): string {
  const words = norm(question).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w));
  const ranked = corpus()
    .map((d) => {
      const title = norm(d.title), summary = norm(d.summary), body = norm(d.body);
      // Raiz das palavras (sem as 3 últimas letras nas longas) para apanhar plurais e flexões.
      const score = words.reduce((s, w) => {
        const r = w.length > 6 ? w.slice(0, -3) : w;
        return s + (title.includes(r) ? 6 : 0) + (summary.includes(r) ? 3 : 0) + Math.min(3, body.split(r).length - 1);
      }, 0);
      return { d, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const pt = locale === "pt";
  if (!ranked.length) {
    return pt
      ? "Não encontrei nada sobre isso na nossa documentação. Escreva para terra.systemltd@gmail.com ou use a [página de contacto](/contacto)."
      : "I couldn't find anything about that in our documentation. Write to terra.systemltd@gmail.com or use the [contact page](/en/contact).";
  }
  const intro = pt
    ? "O assistente com IA ainda não está ligado. Estes documentos do nosso arquivo parecem responder à sua pergunta:"
    : "The AI assistant is not switched on yet. These documents from our archive (in Portuguese) look relevant to your question:";
  return `${intro}\n\n${ranked.map((r) => `- [${r.d.title}](/arquivo/${r.d.slug}): ${r.d.summary}`).join("\n")}`;
}
