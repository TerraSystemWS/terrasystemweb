import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Sobre", description: "Quem é a TerraSystem e como trabalha." };

const principles = [
  { title: "API primeiro", text: "O site, o painel e a app falam com a mesma API. Um novo canal não obriga a reescrever o backend." },
  { title: "O cliente publica sozinho", text: "Se um conteúdo muda mais do que uma vez por ano, tem um ecrã no painel para isso." },
  { title: "Nada escondido", text: "No fim do projeto recebe o código, as credenciais e a documentação. Pode mudar de fornecedor amanhã." },
  { title: "IA com revisão humana", text: "Usamos modelos de linguagem, incluindo o Claude, para acelerar a engenharia e nos produtos. Nada entra em produção sem uma pessoa o ler." },
];

export default function Sobre() {
  return (
    <div className="mx-auto max-w-[84rem] px-5 py-20 sm:px-8 md:py-28">
      <div className="grid gap-16 lg:grid-cols-[1fr_1fr]">
        <div>
          <h1 className="font-display text-display font-semibold">Uma empresa de engenharia, na Praia.</h1>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft lg:pt-4">
          <p>
            A TerraSystem — Soluções Informáticas, Lda desenvolve websites, aplicações móveis, sistemas dedicados e
            a infraestrutura onde correm. Trabalhamos sobretudo para instituições públicas, associações e empresas de
            Cabo Verde, e mantemos em produção os sistemas que construímos.
          </p>
          <p>
            O nome junta as duas coisas de que somos feitos: a terra — um arquipélago vulcânico onde a rede falha e a
            energia custa — e o sistema, a engenharia que tem de funcionar apesar disso.
          </p>
        </div>
      </div>

      <section className="mt-24">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">Como decidimos</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="border-t border-line pt-5">
              <dt className="font-display text-xl font-semibold">{p.title}</dt>
              <dd className="mt-2 max-w-md leading-relaxed text-ink-soft">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-24 grid gap-10 rounded-2xl border border-line bg-white p-8 md:grid-cols-[1fr_1.4fr] md:p-12">
        <h2 className="font-display text-3xl font-semibold">Dados da empresa</h2>
        <dl className="grid grid-cols-[8rem_1fr] gap-x-6 gap-y-3 text-[0.975rem]">
          <dt className="text-ink-mute">Firma</dt><dd>TerraSystem — Soluções Informáticas, Sociedade Unipessoal, Lda</dd>
          <dt className="text-ink-mute">NIF</dt><dd>282670009</dd>
          <dt className="text-ink-mute">Sede</dt><dd>Fazenda, Rua Caixa Económica, Praia, Cabo Verde</dd>
          <dt className="text-ink-mute">Correio</dt><dd><a href="mailto:comercial@terrasystem.cv" className="text-brand hover:underline">comercial@terrasystem.cv</a></dd>
        </dl>
      </section>

      <div className="mt-16">
        <Link href="/contacto" className="btn btn-primary">Falar connosco</Link>
      </div>
    </div>
  );
}
