---
title: VE.T.R.A
summary: Veículo terrestre de reconhecimento e análise com suspensão rocker-bogie de seis rodas.
order: 1
year: 2020
status: Protótipo v0.1
stack: Arduino, rocker-bogie, impressão 3D
---

O **VE.T.R.A** (Veículo Terrestre de Reconhecimento e Análise) é um veículo de patrulha e análise ambiental, pensado para recolher, mapear e fotografar amostras em terreno difícil — encostas, escombros, solo vulcânico.

## Suspensão

Seis rodas, todas com tração. Só as rodas das extremidades viram; as duas centrais dão apoio em zonas inclinadas.

A suspensão segue o sistema **rocker-bogie** descrito por Donald D. Bickler (NASA JPL), o mesmo princípio dos rovers marcianos: permite passar obstáculos maiores do que o raio da roda mantendo o chassis estável em inclinação.

```text
      rocker            bogie
   ●───────────┬───────────●
               │       ╱       ╲
               ●      ●         ●
            (frente)  (meio)   (trás)
```

## Estado

A versão 0.1 (setembro de 2020) define o conceito e a montagem. Os testes de tração e de estabilidade em inclinação ficaram para a versão seguinte.
