"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return <button type="button" className="back-to-top" onClick={() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    document.getElementById("conteudo")?.focus({ preventScroll: true });
  }}>Voltar ao topo <ArrowUp size={15} strokeWidth={1.5} /></button>;
}
