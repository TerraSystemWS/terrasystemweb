---
title: Prémio Nacional de Publicidade
summary: Inscrições, votação pública e avaliação do júri para o prémio nacional de publicidade, com manutenção sob SLA.
order: 1
client: Eme Marketing e Eventos
year: 2022 – 2026
status: Em produção, com manutenção
url: https://pnp.cv
stack: Next.js, Strapi 4, PostgreSQL, Docker, EasyPanel, Amazon S3
updated: 2026-09-24
---

O [pnp.cv](https://pnp.cv) é a plataforma do Prémio Nacional de Publicidade. Recebe as candidaturas das agências, abre a votação ao público e dá ao júri um espaço próprio para avaliar cada peça.

## O problema

A plataforma anterior tinha uma interface pouco reativa e um backoffice pensado para programadores: para mudar um conteúdo era preciso editar código diretamente, o que tornava fácil apagar algo por engano e deixar o site parcial ou totalmente em baixo.

A proposta (projeto **SAS02**) foi separar as partes: um frontend público, uma API e um painel de gestão que qualquer pessoa da organização consegue usar.

## A solução

### Arquitetura

```text
 pnp.cv (Next.js)  ──REST──▶  dashpnp (Strapi 4)  ──▶  PostgreSQL
        │                            │
        └──── votação / inscrições ──┘──────────▶  Amazon S3 (backups diários)
```

O frontend público e o painel correm em contentores Docker geridos com EasyPanel, num servidor a que a TerraSystem acede por VPN.

### Edições

Cada edição do prémio é um objeto próprio: tem datas de abertura e fecho, regulamento, categorias e júri. Isto permite:

- mostrar o prazo de inscrição a partir da data de fim da edição em curso;
- **fechar a votação e a avaliação** das edições passadas sem apagar os dados;
- manter o arquivo histórico de vencedores navegável.

### Inscrições

O formulário segue a ficha oficial da 8.ª edição: concorrente e responsável, meios de veiculação, descrição até 200 palavras e equipa. Cada inscrição fica associada a uma conta pública e é confirmada por correio eletrónico, com a declaração de responsabilidade do regulamento.

### Votação e júri

A votação do público é feita por conta, uma por categoria. O júri entra com sessão própria e só vê as peças que lhe cabem; o identificador do jurado vem da sessão, nunca do browser.

## Manutenção

Desde 2026 a plataforma tem contrato de manutenção e suporte técnico:

| Severidade | Exemplo | Resposta | Resolução |
|---|---|---|---|
| Crítica | Site em baixo, votação impossível | até 4 h | até 8 h |
| Alta | Falha nas inscrições ou no júri | até 24 h | até 2 dias úteis |
| Média | Erro parcial sem impedir o uso | até 3 dias úteis | até 5 dias úteis |
| Baixa | Ajustes visuais | próxima manutenção | até 15 dias úteis |

Objetivo de disponibilidade: **99,5% por mês**, com cobertura contínua durante o período ativo de cada edição. Ver [Níveis de serviço](/arquivo/engenharia/sla).
