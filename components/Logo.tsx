import Link from "next/link";

export function Logo({ suffix, href = "/" }: { suffix?: string; href?: "/" | "/en" | "/arquivo" | "/portal" }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5 text-ink" aria-label="TerraSystem">
      <span className="logo-mark size-8 text-brand" aria-hidden />
      <span className="font-display text-[1.2rem] font-semibold tracking-[-0.03em]">TerraSystem</span>
      {suffix && <span className="border-l border-line pl-2.5 text-[0.95rem] text-ink-mute">{suffix}</span>}
    </Link>
  );
}

export function SearchButton({ compact = false, locale = "pt" }: { compact?: boolean; locale?: "pt" | "en" }) {
  const label = locale === "en" ? "Search" : "Pesquisar";
  return (
    <button
      type="button"
      data-open-palette
      className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-line bg-white px-3 text-sm text-ink-mute hover:border-sky max-sm:w-9 max-sm:px-0"
      aria-label={`${label} (⌘K)`}
    >
      <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      {!compact && <span className="hidden lg:inline">{label}</span>}
      <kbd className="hidden rounded border border-line px-1 font-mono text-[0.7rem] lg:inline">⌘K</kbd>
    </button>
  );
}
