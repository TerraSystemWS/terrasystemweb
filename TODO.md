# Site TerraSystem: o que falta e backlog

Espelho do projeto "Site TerraSystem" no Todoist. Prioridade de p1 (urgente) a p4.

## Falta para pôr online

- [x] Variáveis de ambiente na Vercel (login do portal, `ENABLE_EXPERIMENTAL_COREPACK`)
- [x] `GEMINI_API_KEY` na Vercel: o assistente responde com Gemini (gemini-3.8-flash, reservas 3.5-flash-lite e 3.5-flash). Para o Claude: `TERRA_ASSISTANT_PROVIDER=claude` + `ANTHROPIC_API_KEY` com crédito, e redeploy.
- [x] Domínio terrasystem.cv ligado à Vercel
- [x] Formulário de contacto envia email (SMTP da conta Google; `SMTP_USER` e `SMTP_PASS` na Vercel, testado)
- [x] Email do site passou a terra.systemltd@gmail.com; saíram os botões de email do rodapé e do início
- [x] Assistente junto com o Contacto e botão de mensagens no canto inferior direito
- [x] Hero com o relevo real das ilhas (costa a tracejado, curvas de nível, batimetria, ilhéus)
- [ ] **p1** Apagar a palavra-passe de aplicação Google que foi escrita no chat (criar outra, atualizar a Vercel, redeploy).
- [ ] **p2** Trocar a palavra-passe da área de cliente (`node scripts/hash-password.mjs`, atualizar `.env.local` e Vercel).
- [ ] **p2** Rever privacidade e termos com um jurista (`content/legal/`): Lei 133/V/2001 alterada pela 41/VIII/2013, CNPD, prazos, foro.
- [ ] **p2** Proteção do login contra robôs: limite por IP e Turnstile ou Vercel BotID em `/entrar` e `/api/pergunte`.
- [ ] **p3** Logótipos que faltam em `public/clientes/`: BN, STJ, INE, CNAD, Eme, Africa Business.
- [ ] **p3** Decidir se o assistente pode ligar para o `/arquivo` (fica menos discreto).
- [ ] **p3** Decidir para onde vão as mensagens do formulário: por omissão terra.systemltd@gmail.com; `CONTACT_TO` na Vercel para mudar.

## Falta: backend (módulo `terra` na Gossi)

- [ ] **p2** Criar o módulo `terra` no core-api: endpoints e modelo em `docs/API.md`.
- [ ] **p2** Login dos clientes com o SSO da Gossi (mesmo cookie `gossi_access_token`, vários utilizadores por cliente).
- [ ] **p2** Pagamentos Vinti4 reais via Pagu; testar com a SISP; recibos em PDF.
- [ ] **p3** Suporte real: gravar pedidos, email ao cliente com o número, alerta à equipa nos críticos.
- [ ] **p3** Documentos reais em S3/R2 com links temporários.
- [ ] **p3** Página de estado ligada ao Uptime Kuma; depois tirar `STATUS_IS_DEMO` em `lib/status.ts`.

## Backlog: mais valia

- [ ] **p2** Casos de estudo públicos com resultados (PNP, Zebra Travel, Koha).
- [ ] **p3** Estatísticas sem cookies (Vercel Web Analytics); atualizar a política de privacidade.
- [ ] **p3** Notificações por email no portal: marco concluído, fatura emitida ou a vencer, resposta de suporte.
- [ ] **p3** Aprovação de entregas pelo cliente no portal (substitui as atas em papel).
- [ ] **p3** Pedido de orçamento guiado (estimador com faixa de preço).
- [ ] **p3** Testes automáticos (Playwright) do login, portal e formulários em cada push.
- [ ] **p4** Notas técnicas / blog a partir do trabalho real.
- [ ] **p4** Página de carreiras e estágios.
- [ ] **p4** Assistente do portal com os dados do cliente.
- [ ] **p4** Versão em inglês do arquivo técnico.
- [ ] **p4** Mapa do hero: nome dos ilhéus e localidades ao passar o cursor.
