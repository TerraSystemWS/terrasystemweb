import Link from "next/link";

export default function NotFound() {
  return (
    <main id="conteudo" className="grid min-h-dvh place-items-center px-6">
      <div className="max-w-md text-center">
        <span className="logo-mark size-12 text-sky" aria-hidden />
        <h1 className="mt-6 font-display text-4xl font-semibold">Esta página não existe</h1>
        <p className="mt-3 text-ink-soft">O endereço pode ter mudado. Procure com ⌘K ou volte ao início.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Ir para o início</Link>
          <button type="button" data-open-palette className="btn btn-ghost">Pesquisar</button>
        </div>
      </div>
    </main>
  );
}
