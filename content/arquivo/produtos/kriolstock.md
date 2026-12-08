---
title: KriolStock
summary: Banco de imagens, vídeo e modelos digitais feito em Cabo Verde.
order: 2
year: 2021 – 2026
status: Em desenvolvimento
url: https://kriolstock.com
stack: Next.js 16, FastAPI, PostgreSQL
---

O [KriolStock](https://kriolstock.com) é um banco de ativos digitais — fotografia, vídeo e modelos — com conteúdo de Cabo Verde e para Cabo Verde. Criadores locais vendem; agências e marcas compram com licença clara.

## Planeado: pesquisa por semelhança

A ideia é dar a cada imagem um vetor de características (embedding) e responder a "mais parecidas com esta" com uma consulta de vizinhos mais próximos em PostgreSQL com `pgvector`, sem um motor de pesquisa à parte. Ainda não faz parte da primeira versão.

## Próximos passos

O KriolStock vai passar a ser o módulo `kriolstock` da [Gossi](/arquivo/produtos/gossi), reutilizando a conta única e os pagamentos.
