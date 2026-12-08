"use client";

import { useEffect } from "react";

// Acrescenta um botão "Copiar" a cada bloco de código do artigo.
export function CopyCode() {
  useEffect(() => {
    const pres = document.querySelectorAll<HTMLPreElement>(".prose-doc pre");
    const buttons: HTMLButtonElement[] = [];
    pres.forEach((pre) => {
      if (pre.dataset.copy) return;
      pre.dataset.copy = "1";
      pre.style.position = "relative";
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = "Copiar";
      b.className = "absolute right-2 top-2 rounded border border-night-line bg-night px-2 py-0.5 font-sans text-xs text-sky hover:text-white";
      b.onclick = async () => {
        await navigator.clipboard.writeText(pre.querySelector("code")?.textContent ?? "");
        b.textContent = "Copiado";
        setTimeout(() => (b.textContent = "Copiar"), 1500);
      };
      pre.appendChild(b);
      buttons.push(b);
    });
    return () => buttons.forEach((b) => b.remove());
  }, []);
  return null;
}
