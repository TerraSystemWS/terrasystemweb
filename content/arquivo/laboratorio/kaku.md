---
title: KAKU VPE-001
summary: Aeromodelo elétrico de voo vertical para testar motores, controladores de voo e ligações de rádio.
order: 2
status: Em bancada
stack: Arduino, módulos RF, C++, controlador de voo
---

O **KAKU VPE-001** (veículo de propulsão elétrica) é o primeiro projeto da TerraSystem em aeromodelismo. O objetivo não é voar longe: é medir, em bancada e em voo vertical, que motor, hélice e controlador são precisos para levantar uma dada carga.

## Módulos

| Módulo | Função |
|---|---|
| Data link | Dois módulos RF Arduino: telemetria do KAKU para terra e comandos de terra para o KAKU |
| Estação de terra | Recebe telemetria e envia comandos; abstrai o protocolo |
| Software de controlo | Interface para controlo manual da estação e do aeromodelo |
| Microcontrolador | Processa a informação a bordo e na estação |
| Estrutura | Suporte de todo o sistema |
| Hélices | Técnicas próprias de produção de hélices |

## O problema conhecido

Com uma só hélice, o binário do motor faz o corpo rodar. Faz parte da experiência: medir esse binário e testar algoritmos de compensação antes de passar a um desenho com mais rotores.

## Protocolo

A estação envia códigos curtos; o KAKU descodifica cada código e executa a ação correspondente. Separar codificação e ação permite trocar o rádio sem mexer na lógica de voo.
