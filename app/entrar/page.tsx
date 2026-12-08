import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Logo";
import { getSession } from "@/lib/api";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Entrar na área de cliente", robots: { index: false } };

export default async function Entrar({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await getSession()) redirect("/portal");
  const { next } = await searchParams;
  return (
    <main id="conteudo" className="grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-16">
          <h1 className="font-display text-4xl font-semibold">Área de cliente</h1>
          <p className="mt-3 text-ink-soft">Entre para ver o estado dos seus projetos e as suas faturas.</p>
          <div className="mt-10">
            <LoginForm next={next} />
          </div>
          <p className="mt-10 text-sm text-ink-mute">
            Não tem acesso ou esqueceu a palavra-passe? Escreva para{" "}
            <a href="mailto:terra.systemltd@gmail.com" className="text-brand hover:underline">terra.systemltd@gmail.com</a>.
          </p>
        </div>
        <Link href="/" className="text-sm text-ink-mute hover:text-ink">Voltar ao site</Link>
      </div>
      <aside className="relative hidden overflow-hidden bg-night lg:block" aria-hidden>
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" viewBox="0 0 600 800">
          {Array.from({ length: 22 }, (_, i) => (
            <ellipse key={i} cx={360 + i * 3} cy={420 - i * 2} rx={40 + i * 22} ry={34 + i * 19} fill="none" stroke={i % 5 === 0 ? "#1967ae" : "#1d3650"} strokeWidth={i % 5 === 0 ? 1.4 : 1} transform={`rotate(${-12 + i * 0.6} 360 420)`} />
          ))}
        </svg>
        <div className="absolute bottom-12 left-12 right-12">
          <p className="max-w-md font-display text-3xl leading-tight text-white">Marcos, entregas e faturas de cada projeto, num só lugar.</p>
        </div>
      </aside>
    </main>
  );
}
