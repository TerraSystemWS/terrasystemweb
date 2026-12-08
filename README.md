# terrasystem.cv

Site da TerraSystem — Soluções Informáticas, Lda.

- **Site público**: início, serviços, laboratório, sobre e contacto
- **Área de cliente** (`/portal`): estado dos projetos, marcos, entregas, contratos de manutenção, faturas e pagamento online (Vinti4, via Pagu)
- **Arquivo técnico** (`/arquivo`): portfólio em formato de documentação. Fora do menu e do Google (`noindex`); chega-se pelo link discreto no rodapé ou pela pesquisa ⌘K

Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4, TypeScript.

## Correr

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build && pnpm start
```

Sem `TERRA_API_URL` o site usa os dados de exemplo de `lib/mock.ts`. O acesso à área de cliente
vem de variáveis de ambiente (ver `.env.example`): o email, uma hash scrypt da palavra-passe e um
segredo para assinar o cookie. A palavra-passe nunca está no código. Em local ficam em `.env.local`
(fora do git); na Vercel, em Settings → Environment Variables. Nova hash: `node scripts/hash-password.mjs`.

## Ligar ao backend

O backend vai ser um módulo `terra` do core-api da Gossi (Spring Boot). Basta definir:

```bash
TERRA_API_URL=https://api.gossi.com
```

Contrato completo em [docs/API.md](docs/API.md). Todo o acesso a dados está em `lib/api.ts`.

## Onde mexer

| O quê | Onde |
|---|---|
| Páginas do arquivo | `content/arquivo/<secção>/<página>.md` (frontmatter + markdown) |
| Secções do arquivo | `SECTIONS` em `lib/arquivo.ts` |
| Dados de demonstração | `lib/mock.ts` |
| Cores e tipografia | `@theme` em `app/globals.css` |
| Relevo do hero | `components/TerrainHero.tsx`; dados reais em `public/relief/` (gerar com `node scripts/build-relief.mjs`, fonte: Terrain Tiles da AWS — SRTM, ETOPO1, GEBCO) |
| Textos PT/EN das páginas públicas | `components/pages/*.tsx` (objeto `t`) e `lib/i18n.ts` (rotas, menu, rodapé) |
| Privacidade e termos | `content/legal/<pt\|en>/*.md` |
| Página de estado | `lib/status.ts` (dados ilustrativos até ligar à monitorização) |
| Assistente "Pergunte" | `lib/assistant.ts` (instruções, escolha do fornecedor) e `lib/assistant-providers.ts`; Gemini por omissão (`GEMINI_API_KEY`), Claude com `TERRA_ASSISTANT_PROVIDER=claude` e `ANTHROPIC_API_KEY` |
| Suporte e documentos (demo) | `mockTickets` e `mockDocuments` em `lib/mock.ts` |
