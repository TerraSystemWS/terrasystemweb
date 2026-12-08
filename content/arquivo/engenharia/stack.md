---
title: Stack
summary: As tecnologias que usamos por omissão e quando nos desviamos delas.
order: 2
---

Escolhemos tecnologias maduras, com comunidade grande e que um outro programador consiga manter depois de nós.

| Camada | Por omissão | Alternativas |
|---|---|---|
| Frontend web | Next.js, React, TypeScript, Tailwind CSS | WordPress para sites de conteúdo |
| Mobile | Flutter (Android, iOS, web) | — |
| Backend | Spring Boot (Java) | Strapi, Laravel, FastAPI |
| Base de dados | PostgreSQL | MySQL/MariaDB quando o produto o exige (Koha) |
| Ficheiros | Amazon S3, Cloudflare R2 | Cloudinary |
| Alojamento | Vercel (frontend), AWS ou Google Cloud (backend) | Servidor do cliente, via Docker |
| Pagamentos | Vinti4 / SISP, através do Pagu | — |

## Inteligência artificial

Usamos modelos de linguagem — em particular os modelos **Claude** — em duas frentes:

- **No produto**: pesquisa semântica, classificação de documentos, extração de dados de formulários e fichas, com revisão humana no fim.
- **Na engenharia**: revisão de código, testes e documentação. Todo o código que entra em produção é lido e aprovado por uma pessoa.

Os dados de um cliente só são enviados a um modelo externo com o acordo explícito desse cliente.
