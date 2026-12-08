---
title: Kontas
summary: Livro de contas pessoal e empresarial, com contabilidade em partidas dobradas por baixo de uma interface simples.
order: 3
year: 2026
status: Teste interno
stack: Flutter, SQLite, Supabase, PostgreSQL
updated: 2026-12-08
---

O Kontas regista receitas e despesas como qualquer app de finanças, mas guarda tudo em **partidas dobradas**. Para quem usa é um livro de contas; para o contabilista, é um diário com balancete.

## Duas versões, o mesmo código

| | Grátis | Kontas Cloud |
|---|---|---|
| Dados | SQLite no aparelho | PostgreSQL no Supabase |
| Entrar | Perfil local e PIN opcional | Correio e palavra-passe |
| Sincronização | — | Entre aparelhos |

A app fala com uma interface `Backend` com duas implementações (`LocalBackend` e `SupabaseBackend`). Passar da versão grátis para a Cloud é um assistente que importa os dados do aparelho.

Corre em Android, iOS e web a partir do mesmo código Flutter.
