---
title: Zebra Travel
summary: Agência de viagens online com loja, excursões, hotéis, viagens em grupo e faturação verificável.
order: 3
client: Zebra Travel
year: 2025 – 2026
status: Em produção
url: https://www.zebratravel.net
stack: Next.js 16, Spring Boot, PostgreSQL 16, Nginx, Cloudflare Turnstile, Vercel, AWS Lightsail
updated: 2026-08-18
---

A [Zebra Travel](https://www.zebratravel.net) vende excursões, estadias em hotel, pacotes de viagem em grupo e vouchers. O sistema tem três partes: o site público, o painel interno (ZebraDM) e a API.

## Arquitetura

| Componente | Tecnologia | Onde corre |
|---|---|---|
| Site público | Next.js 16 | Vercel |
| Painel ZebraDM | Next.js 16 | Vercel |
| API | Spring Boot (Java 17) | AWS Lightsail, via systemd e Nginx |
| Base de dados | PostgreSQL 16 | Mesmo servidor da API |

### Um servidor pequeno, bem medido

A API corre num servidor com menos de 1 GB de RAM. O heap Java está limitado a 400 MB, há 2 GB de swap como rede de segurança e a firewall só abre SSH, HTTP e HTTPS. As imagens carregadas na Media Library são convertidas para WebP no servidor.

## Funcionalidades

- **Loja e checkout** com vouchers, preços promocionais e NIF opcional.
- **Faturas verificáveis**: uma página pública confirma a autenticidade de uma fatura a partir do seu código.
- **Viagens em grupo** com contagem decrescente e carrossel; páginas de destino com galeria e reserva.
- **Hotéis** com nomes de quartos uniformizados ("código — tipo").
- **Proteção contra bots** com Cloudflare Turnstile no login, registo, contacto, newsletter e candidaturas.

## Conteúdo dinâmico

Galeria, novidades, excursões populares, equipa, patrocinadores e testemunhos vêm todos da API. A equipa da agência muda a página inicial a partir do painel.
