---
title: Níveis de serviço
summary: O que inclui um contrato de manutenção, tempos de resposta e como medimos a disponibilidade.
order: 4
---

## O que está incluído

- **Acompanhamento dedicado**: horas semanais para manutenção preventiva, monitorização e atualizações.
- **Cópias de segurança diárias** da base de dados e dos ficheiros, guardadas fora do servidor de produção (Amazon S3).
- **Teste de recuperação completo** todos os trimestres, com o resultado partilhado com o cliente.
- **Monitorização contínua**: disponibilidade, espaço em disco, validade dos certificados SSL, erros da aplicação e sucesso dos backups.
- **Correção de falhas** em funcionalidades existentes, sem custo adicional e sem consumir as horas semanais.
- **Relatório mensal** de estado do sistema.

## Tempos de resposta

| Severidade | Resposta | Resolução |
|---|---|---|
| Crítica | até 4 h | até 8 h |
| Alta | até 24 h | até 2 dias úteis |
| Média | até 3 dias úteis | até 5 dias úteis |
| Baixa | próxima manutenção | até 15 dias úteis |

Os prazos contam dentro da janela de cobertura (dias úteis, 08h00–20h00, hora de Cabo Verde). Em períodos críticos para o cliente — uma votação, um lançamento — a cobertura passa a contínua.

## Disponibilidade

Objetivo por omissão: **99,5% por mês**, medido por monitorização externa. Na área de cliente, cada contrato mostra a disponibilidade do último mês, o último backup e o último teste de recuperação.
