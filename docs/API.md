# Contrato de API — módulo `terra` do core-api (Gossi)

O frontend chama estes endpoints quando `TERRA_API_URL` está definido. Sem essa variável usa `lib/mock.ts`.
Os tipos exatos estão em `lib/types.ts`. Todas as chamadas reencaminham o cookie de sessão do SSO Gossi.

## Reutilizado de módulos que já existem

| Método | Caminho | Módulo | Uso no site |
|---|---|---|---|
| POST | `/api/auth/login` | auth | Login (`{ email, password }`) — responde com `Set-Cookie: gossi_access_token, gossi_refresh_token` |
| POST | `/api/auth/logout` | auth | Sair |
| GET | `/api/pagu/invoices/{id}/checkout` | pagu | **Link de pagamento**: o botão "Pagar" aponta para aqui (formulário Vinti4) |

> O frontend reaplica os cookies devolvidos pelo login no seu próprio domínio (`terrasystem.cv`).
> Se o core-api correr noutro domínio, o login passa por este servidor; o resto das chamadas é feito
> do lado do servidor (Server Components), por isso não há CORS a configurar para o browser.

## Novos, a criar no módulo `terra`

| Método | Caminho | Resposta | Notas |
|---|---|---|---|
| GET | `/api/terra/me` | `Session` | `UserDto` + nome e empresa do cliente. 401 sem sessão |
| GET | `/api/terra/projects` | `Project[]` | Só os projetos do cliente da sessão |
| GET | `/api/terra/projects/{id}` | `Project` | 404 se não pertencer ao cliente |
| GET | `/api/terra/invoices` | `Invoice[]` | Faturas do cliente (Pagu, `originModule = "terra"`) com linhas, número fiscal, vencimento e projeto |
| GET | `/api/terra/invoices/{id}` | `Invoice` | 404 se não pertencer ao cliente |
| GET | `/api/terra/tickets` | `Ticket[]` | Pedidos de suporte do cliente, mais recentes primeiro |
| GET | `/api/terra/tickets/{id}` | `Ticket` | Com o histórico de mensagens. 404 se não pertencer ao cliente |
| POST | `/api/terra/tickets` | 201 `Ticket` | `{ projectId, priority, subject, text }`; avisa a equipa e envia o número por correio |
| POST | `/api/terra/tickets/{id}/messages` | 201 | `{ text }` — resposta do cliente |
| GET | `/api/terra/documents` | `ClientDocument[]` | Propostas, contratos, atas, relatórios e manuais do cliente |
| GET | `/api/terra/documents/{id}/download` | ficheiro | Ou redireciona para um link temporário do S3/R2 |
| GET | `/api/terra/status` | estado | Para a página pública /estado (a partir do Uptime Kuma); por agora `lib/status.ts` |
| POST | `/api/terra/contact` | 204 | Formulário de contacto público: `{ name, email, organization, topic, message }` |

### Estados

- `Project.status`: `PROPOSTA`, `EM_CURSO`, `EM_REVISAO`, `ENTREGUE`, `MANUTENCAO`, `PAUSADO`
- `Invoice.status`: o mesmo enum do Pagu — `PENDING`, `PAID`, `FAILED`, `CANCELLED`
- `Ticket.status`: `ABERTO`, `EM_ANALISE`, `AGUARDA_CLIENTE`, `RESOLVIDO`; `Ticket.priority`: `BAIXA`, `MEDIA`, `ALTA`, `CRITICA` (tempos do SLA)

### Sugestão de modelo (schema `terra.*`)

- `client` (id, nome, NIF) e `client_member` (client_id, user_id) — liga contas Gossi a clientes
- `project` (+ `milestone`, `project_update`, `deliverable`, `sla_snapshot`)
- `ticket` + `ticket_message`; `client_document` (ficheiro no S3/R2)
- `invoice_detail` (invoice_id do Pagu, número fiscal, vencimento, project_id) + `invoice_line`

O módulo `terra` lê as faturas através da service layer pública do `pagu`, nunca do repository diretamente.
