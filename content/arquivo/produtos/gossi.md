---
title: Gossi
summary: Ecossistema digital para Cabo Verde e a diáspora — pesquisa, notícias, publicidade, pagamentos e conta única.
order: 1
year: 2026
status: Em desenvolvimento
stack: Next.js 16, Turborepo, Spring Boot 3.5, Java 25, PostgreSQL 18, Cloudflare
---

"Gossi" quer dizer "agora" em kriolu. É uma marca-chapéu: cada serviço vive no seu subdomínio, mas todos partilham a conta, a identidade visual e os pagamentos.

## Módulos

| Serviço | Estado |
|---|---|
| Pesquisa (gossi.com) | Implementado |
| Conta única (conta.gossi.com) | Implementado |
| Notícias e eventos, com o Bocamundo | Implementado |
| Publicidade (ads.gossi.com) | Implementado, com clientes |
| Loja de apps (apps.gossi.com) | Fase 1 — catálogo |
| Pagu — pagamentos Vinti4/SISP | Implementado |
| Rent a car, viagens, vídeo, KriolStock | Planeado |

## Arquitetura

O backend é um **monólito modular** em Spring Boot: um único deployable, com um schema PostgreSQL por módulo. Os módulos só comunicam através da camada de serviço pública, o que torna a extração de um módulo para serviço próprio mecânica, quando houver motivo para isso.

O frontend é um monorepo Turborepo com uma app Next.js por subdomínio e pacotes partilhados (UI, sessão, cliente de API).

## Ligação à TerraSystem

A área de cliente deste site vai ser um módulo do core-api da Gossi: reutiliza a conta única para o login e o **Pagu** para os links de pagamento das faturas.
