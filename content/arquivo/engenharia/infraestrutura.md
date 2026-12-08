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
| Amazon WorkMail | Correio com o domínio do cliente | 4 USD por conta/mês |
| Vercel | Frontend | Plano gratuito ou Pro |

Total habitual: **50 a 55 USD por mês**.

## Google Cloud

Quando o cliente já usa Google Workspace ou precisa de serviços da Google (Maps, BigQuery, modelos Gemini), a mesma arquitetura corre em Google Cloud: Cloud Run ou Compute Engine para a API, Cloud SQL para PostgreSQL e Cloud Storage para ficheiros e backups. Os custos são da mesma ordem dos da AWS.

## Porquê a base de dados à parte

Se o servidor da aplicação falhar, a base de dados continua intacta noutro ambiente. Para sistemas pequenos é possível pôr tudo num único servidor e reduzir o custo; dizemos sempre ao cliente o que perde com isso.

## Servidores do cliente

Quando a instituição tem servidores próprios, instalamos em Docker (EasyPanel) e acedemos por VPN. É o caso do [Prémio Nacional de Publicidade](/arquivo/plataformas/pnp).
