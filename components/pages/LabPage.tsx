import type { Locale } from "@/lib/i18n";

export const labMeta = {
  pt: { title: "Laboratório", description: "Robótica, aeromodelismo e sistemas embebidos no laboratório da TerraSystem." },
  en: { title: "Lab", description: "Robotics, model aircraft and embedded systems in the TerraSystem lab." },
};

const t = {
  pt: {
    h1: "O laboratório",
    lead: "Software que só corre em servidores ensina pouco sobre falhas reais. No laboratório trabalhamos com microcontroladores, rádio e motores — sistemas em que um erro se vê, se ouve e às vezes cai. É aqui que testamos ideias antes de as levar para os produtos dos clientes.",
    vetraWhen: "Protótipo v0.1, 2020",
    vetraFull: "Veículo Terrestre de Reconhecimento e Análise",
    vetraP1: "Um veículo de patrulha e análise ambiental, pensado para recolher, mapear e fotografar amostras em terreno difícil — encostas, escombros, solo vulcânico.",
    vetraP2: "Tem seis rodas com tração; só as das extremidades viram. A suspensão segue o sistema rocker-bogie descrito por Donald Bickler no JPL da NASA, o mesmo dos rovers marcianos: passa obstáculos maiores do que o raio da roda sem perder a estabilidade em inclinação.",
    vetraFig: "Esquema lateral da suspensão rocker-bogie: um braço (rocker) liga a roda da frente a um segundo braço (bogie) que suporta as rodas do meio e de trás.",
    rocker: "liga a roda da frente ao bogie e pivota no chassis.",
    bogie: "reparte a carga entre as rodas do meio e de trás.",
    kakuWhen: "Em bancada",
    kakuFull: "Veículo de propulsão elétrica, voo vertical",
    kakuP1: "O primeiro projeto da TerraSystem em aeromodelismo. O objetivo é medir que motor, hélice e controlador são precisos para levantar uma dada carga, e testar algoritmos e módulos de comunicação.",
    kakuP2: "Com uma só hélice, o binário do motor faz o corpo rodar. Faz parte da experiência: medir esse binário e compensá-lo em software antes de passar a um desenho com mais rotores.",
    modules: "Como os módulos falam",
    chain: [
      ["Software de controlo", "Interface para o operador, na estação de terra."],
      ["Estação de terra", "Codifica cada ordem num código curto e envia-o por rádio."],
      ["Data link RF", "Dois módulos Arduino: comandos para cima, telemetria para baixo."],
      ["Microcontrolador a bordo", "Descodifica o código e executa a ação no controlador de voo."],
    ],
    chainNote: "Separar codificação e ação permite trocar o rádio sem mexer na lógica de voo.",
  },
  en: {
    h1: "The lab",
    lead: "Software that only runs on servers teaches little about real failures. In the lab we work with microcontrollers, radio and motors — systems where a mistake can be seen, heard and sometimes falls. This is where we test ideas before taking them into client products.",
    vetraWhen: "Prototype v0.1, 2020",
    vetraFull: "Land Vehicle for Reconnaissance and Analysis",
    vetraP1: "A patrol and environmental analysis vehicle, designed to collect, map and photograph samples on difficult ground — slopes, rubble, volcanic soil.",
    vetraP2: "It has six driven wheels; only the outer ones steer. The suspension follows the rocker-bogie system described by Donald Bickler at NASA's JPL, the same one used on Mars rovers: it climbs obstacles larger than the wheel radius without losing stability on slopes.",
    vetraFig: "Side view of the rocker-bogie suspension: one arm (rocker) links the front wheel to a second arm (bogie) carrying the middle and rear wheels.",
    rocker: "links the front wheel to the bogie and pivots on the chassis.",
    bogie: "shares the load between the middle and rear wheels.",
    kakuWhen: "On the bench",
    kakuFull: "Electric propulsion vehicle, vertical flight",
    kakuP1: "TerraSystem's first model aircraft project. The goal is to measure which motor, propeller and controller are needed to lift a given load, and to test algorithms and communication modules.",
    kakuP2: "With a single propeller, the motor's torque spins the body. That is part of the experiment: measure the torque and compensate for it in software before moving to a multi-rotor design.",
    modules: "How the modules talk",
    chain: [
      ["Control software", "The operator's interface, at the ground station."],
      ["Ground station", "Encodes each command as a short code and sends it by radio."],
      ["RF data link", "Two Arduino modules: commands up, telemetry down."],
      ["On-board microcontroller", "Decodes the code and runs the action on the flight controller."],
    ],
    chainNote: "Keeping encoding and action apart means the radio can be swapped without touching the flight logic.",
  },
};

export function LabPage({ locale }: { locale: Locale }) {
  const s = t[locale];
  return (
    <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 md:py-28">
      <h1 className="max-w-4xl font-display text-display font-semibold">{s.h1}</h1>
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">
        {s.lead}
      </p>

      <article className="mt-20 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-sm text-ink-mute">{s.vetraWhen}</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">VE.T.R.A</h2>
          <p className="mt-1 text-ink-soft">{s.vetraFull}</p>
          <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
            <p>{s.vetraP1}</p>
            <p>{s.vetraP2}</p>
          </div>
        </div>
        <figure className="rounded-2xl border border-line bg-white p-8">
          <svg viewBox="0 0 400 200" className="w-full text-brand" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" role="img" aria-labelledby="vetra-t">
            <title id="vetra-t">{s.vetraFig}</title>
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
            <span><span className="font-medium text-ink">Rocker</span>: {s.rocker}</span>
            <span><span className="font-medium text-ink">Bogie</span>: {s.bogie}</span>
          </figcaption>
        </figure>
      </article>

      <article className="mt-20 grid gap-12 border-t border-line pt-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <p className="text-sm text-ink-mute">{s.kakuWhen}</p>
          <h2 className="mt-2 font-display text-4xl font-semibold">KAKU VPE-001</h2>
          <p className="mt-1 text-ink-soft">{s.kakuFull}</p>
          <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
            <p>{s.kakuP1}</p>
            <p>{s.kakuP2}</p>
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-white p-8">
          <h3 className="font-display text-lg font-semibold">{s.modules}</h3>
          <ol className="mt-6 space-y-5">
            {s.chain.map(([t, d], i) => (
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
            {s.chainNote}
          </p>
        </div>
      </article>
    </div>
  );
}
