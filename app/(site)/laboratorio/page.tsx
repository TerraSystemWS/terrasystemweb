import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Laboratório",
  description: "Robótica, aeromodelismo e sistemas embebidos no laboratório da TerraSystem.",
};

export default function Laboratorio() {
  return (
    <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 md:py-28">
      <h1 className="max-w-4xl font-display text-display font-semibold">O laboratório</h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
        Software que só corre em servidores ensina pouco sobre falhas reais. No laboratório trabalhamos com
        microcontroladores, rádio e motores — sistemas em que um erro se vê, se ouve e às vezes cai. É aqui que
        testamos ideias antes de as levar para os produtos dos clientes.
      </p>

      <article className="mt-20 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-sm text-ink-mute">Protótipo v0.1, 2020</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">VE.T.R.A</h2>
          <p className="mt-1 text-ink-soft">Veículo Terrestre de Reconhecimento e Análise</p>
          <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
            <p>
              Um veículo de patrulha e análise ambiental, pensado para recolher, mapear e fotografar amostras em terreno
              difícil — encostas, escombros, solo vulcânico.
            </p>
            <p>
              Tem seis rodas com tração; só as das extremidades viram. A suspensão segue o sistema rocker-bogie
              descrito por Donald Bickler no JPL da NASA, o mesmo dos rovers marcianos: passa obstáculos maiores do
              que o raio da roda sem perder a estabilidade em inclinação.
            </p>
          </div>
        </div>
        <figure className="rounded-2xl border border-line bg-white p-8">
          <svg viewBox="0 0 400 200" className="w-full text-brand" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" role="img" aria-labelledby="vetra-t">
            <title id="vetra-t">Esquema lateral da suspensão rocker-bogie: um braço (rocker) liga a roda da frente a um segundo braço (bogie) que suporta as rodas do meio e de trás.</title>
            <rect x="120" y="30" width="170" height="40" rx="6" />
            <circle cx="170" cy="78" r="5" fill="currentColor" />
            <path d="M170 78 80 140 M170 78 250 118" />
            <circle cx="250" cy="118" r="5" fill="currentColor" />
            <path d="M250 118 215 160 M250 118 320 160" />
            <circle cx="80" cy="160" r="22" /><circle cx="215" cy="160" r="22" /><circle cx="320" cy="160" r="22" />
            <path d="M20 182h360" stroke="var(--color-line)" />
            <path d="M260 30V12h26" />
          </svg>
          <figcaption className="mt-6 grid grid-cols-2 gap-4 text-sm text-ink-mute">
            <span><span className="font-medium text-ink">Rocker</span>: liga a roda da frente ao bogie e pivota no chassis.</span>
            <span><span className="font-medium text-ink">Bogie</span>: reparte a carga entre as rodas do meio e de trás.</span>
          </figcaption>
        </figure>
      </article>

      <article className="mt-20 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-sm text-ink-mute">Em bancada</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">KAKU VPE-001</h2>
          <p className="mt-1 text-ink-soft">Veículo de propulsão elétrica, voo vertical</p>
          <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
            <p>
              O primeiro projeto da TerraSystem em aeromodelismo. O objetivo é medir que motor, hélice e controlador
              são precisos para levantar uma dada carga, e testar algoritmos e módulos de comunicação.
            </p>
            <p>
              Com uma só hélice, o binário do motor faz o corpo rodar. Faz parte da experiência: medir esse binário e
              compensá-lo em software antes de passar a um desenho com mais rotores.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-white p-8">
          <h3 className="font-display text-lg font-semibold">Como os módulos falam</h3>
          <ol className="mt-6 space-y-5">
            {[
              ["Software de controlo", "Interface para o operador, na estação de terra."],
              ["Estação de terra", "Codifica cada ordem num código curto e envia-o por rádio."],
              ["Data link RF", "Dois módulos Arduino: comandos para cima, telemetria para baixo."],
              ["Microcontrolador a bordo", "Descodifica o código e executa a ação no controlador de voo."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mist/60 font-mono text-sm text-brand-deep">{i + 1}</span>
                <div>
                  <p className="font-medium">{t}</p>
                  <p className="text-sm text-ink-mute">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t border-line pt-4 text-sm text-ink-mute">
            Separar codificação e ação permite trocar o rádio sem mexer na lógica de voo.
          </p>
        </div>
      </article>
    </div>
  );
}
