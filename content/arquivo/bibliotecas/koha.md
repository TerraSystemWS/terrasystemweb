---
title: Catálogos Koha
summary: Instalação, migração e manutenção do sistema de bibliotecas Koha em quatro instituições públicas.
order: 1
client: BNCV, CNAD, STJ, INE
status: Em produção
stack: Koha, MariaDB, Apache, Zebra, Linux
---

O [Koha](https://koha-community.org) é um sistema integrado de gestão de bibliotecas, livre e usado em milhares de instituições. A TerraSystem instalou-o, configurou-o e migrou catálogos para quatro instituições cabo-verdianas.

## Instalações

| Instituição | Catálogo | Acesso |
|---|---|---|
| Biblioteca Nacional de Cabo Verde | [catalogo.bn.cv](https://catalogo.bn.cv) | Público |
| Centro Nacional de Artesanato e Design | [cib.cnad.cv](http://cib.cnad.cv) | Público |
| Supremo Tribunal de Justiça | [biblioteca.stj.cv](https://biblioteca.stj.cv) | Público |
| Instituto Nacional de Estatística (Biblioteca Andreza) | bibliotecaandreza.ine.cv | Interno |

## O que envolve um projeto Koha

1. **Levantamento**: como a biblioteca cataloga hoje (fichas, folhas de cálculo, outro software).
2. **Normalização**: conversão dos registos para MARC 21, limpeza de autores e assuntos duplicados.
3. **Instalação** num servidor Linux, com pesquisa Zebra e acesso público (OPAC) com a identidade da instituição.
4. **Formação** das equipas de catalogação e empréstimo.
5. **Manutenção**: atualizações de segurança, backups e novas versões do Koha.

## Em estudo: IA na catalogação

A normalização de registos é o passo mais lento. Estamos a estudar o uso de modelos de linguagem para sugerir campos MARC a partir de descrições livres e para encontrar duplicados com grafias diferentes, sempre com a decisão final do bibliotecário.
