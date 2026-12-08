---
title: Infraestrutura
summary: Onde alojamos os sistemas, quanto custa e porquê.
order: 3
---

A configuração de referência para um sistema com site, API e base de dados:

| Serviço | Uso | Custo indicativo |
|---|---|---|
| AWS EC2 (2 vCPU, 4 GB) | API e painel | ~36 USD/mês |
| AWS RDS PostgreSQL (db.t4g.micro) | Base de dados fora do servidor da aplicação | ~12 USD/mês |
| Amazon S3 | Ficheiros e backups | 0,023 USD por GB |
| Zoho Mail | Correio com o domínio do cliente, alojado pela Zoho | 1 a 4 USD por conta/mês |
| Correio TerraSystem (bare metal) | Correio com o domínio do cliente, num servidor alojado e gerido pela TerraSystem | Sob orçamento |
| Vercel | Frontend | Plano gratuito ou Pro |

Total habitual: **50 a 55 USD por mês**.

## Google Cloud

Quando o cliente já usa Google Workspace ou precisa de serviços da Google (Maps, BigQuery, modelos Gemini), a mesma arquitetura corre em Google Cloud: Cloud Run ou Compute Engine para a API, Cloud SQL para PostgreSQL e Cloud Storage para ficheiros e backups. Os custos são da mesma ordem dos da AWS.

## Correio eletrónico

Todos os sistemas precisam de correio com o domínio do cliente (`nome@instituicao.cv`), tanto para as pessoas como para as mensagens automáticas do sistema: confirmações, recuperação de palavra-passe, faturas. Oferecemos duas opções.

### Zoho Mail

Correio alojado pela Zoho, sem servidor para manter. É a opção por omissão para equipas pequenas e médias.

| Plano | Armazenamento por conta | Preço indicativo |
|---|---|---|
| Gratuito | 5 GB | 0 USD, até 5 contas num domínio, sem IMAP (só web e app Zoho) |
| Mail Lite | 5 GB ou 10 GB | 1 a 1,25 USD por conta/mês |
| Mail Premium | 50 GB, mais arquivo de retenção | 4 USD por conta/mês |

Os planos pagos são faturados anualmente; os preços variam por região e devem ser confirmados na [página de preços da Zoho](https://www.zoho.com/mail/zohomail-pricing.html) no momento da proposta. Nós configuramos o domínio (MX, SPF, DKIM e DMARC), migramos as caixas antigas e criamos as contas.

### Correio TerraSystem, em bare metal

Um servidor de correio próprio, numa máquina física dedicada, alojado e gerido pela TerraSystem. Indicado quando a instituição quer os dados de correio sob controlo próprio, muitas contas sem custo por utilizador, ou regras que um serviço partilhado não permite.

- **Software:** [mailcow](https://mailcow.email) em Docker, que junta Postfix (envio e receção), Dovecot (IMAP), Rspamd (antispam e antivírus) e SOGo (webmail, calendário e contactos).
- **Servidor:** máquina dedicada com pelo menos 6 GB de RAM para o sistema, mais o disco das caixas de correio, com discos em espelho.
- **Entrega:** registos SPF, DKIM (chave de 2048 bits por domínio), DMARC e DNS reverso (PTR) configurados; endereço IP fixo, aquecido aos poucos e vigiado em listas negras.
- **Operação:** backups diários das caixas para fora do servidor, atualizações de segurança, monitorização de filas e de entrega, e suporte às contas.

O preço depende do número de contas e do espaço; inclui o servidor, a gestão e o suporte, sem custo por conta.

| | Zoho Mail | Correio TerraSystem |
|---|---|---|
| Onde ficam os dados | Centros de dados da Zoho | Servidor dedicado gerido pela TerraSystem |
| Custo | Por conta, anual | Fixo, independente do número de contas |
| Manutenção | Da Zoho | Nossa, com contrato |
| Indicado para | Equipas até algumas dezenas de pessoas | Instituições com muitas contas ou requisitos de soberania dos dados |

## Porquê a base de dados à parte

Se o servidor da aplicação falhar, a base de dados continua intacta noutro ambiente. Para sistemas pequenos é possível pôr tudo num único servidor e reduzir o custo; dizemos sempre ao cliente o que perde com isso.

## Servidores do cliente

Quando a instituição tem servidores próprios, instalamos em Docker (EasyPanel) e acedemos por VPN. É o caso do [Prémio Nacional de Publicidade](/arquivo/plataformas/pnp).
