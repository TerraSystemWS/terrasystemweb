---
title: Rent a Car Verde
summary: Reservas online de aluguer de viaturas com painel de frota, faturação mensal e app Android.
order: 4
client: Rent a Car Verde
year: 2025 – 2026
status: Em produção
stack: Next.js 16, Spring Boot 3.5, PostgreSQL, next-intl (pt/en/fr), Docker
updated: 2026-11-08
---

Sistema completo de aluguer de viaturas: o cliente reserva no site em português, inglês ou francês, e a equipa gere a frota, as entregas e a faturação num painel próprio.

## Reservas

- Aluguer por **períodos de 24 horas**, com estimativa no site que contempla meias diárias.
- Área de cliente com **extensão de aluguer**: nova data de devolução, orçamento e pagamento.
- Páginas de privacidade e de eliminação de conta, exigidas pela Google Play para a app Android.

## Painel de frota

- Calendário de reservas e de **alugueres feitos fora do site**, com deteção de conflitos.
- Fluxo "Pegou / Devolveu" com confirmação: só se pode marcar a recolha a partir do dia reservado, e a devolução só depois da recolha. Atrasos são calculados e cobrados no registo da devolução.
- Mensagens com anexos, a partir do painel.

## Relatórios

Vista por mês com fluxo de caixa, receita por dia e taxa de ocupação; relatórios de 2, 3, 6 e 12 meses, por viatura, com exportação em CSV e PDF.

> Este projeto vai ser o primeiro cliente do módulo `rentacar` da plataforma [Gossi](/arquivo/produtos/gossi).
