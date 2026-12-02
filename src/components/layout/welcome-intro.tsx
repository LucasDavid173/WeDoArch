"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { trapDialogFocus } from "@/lib/dialog-focus";
import { Button } from "@/components/ui/button";
import { AmbientSequence } from "@/components/sections/ambient-film";

// Executado durante a leitura do HTML, antes de o cabeçalho e a homepage existirem.
// A decisão usa a mesma chave e as mesmas condições da inicialização React.
const initialIntroScript = `(function(){if(location.pathname!=="/"||location.hash)return;var seen=false;try{seen=sessionStorage.getItem("wda-intro-seen")==="1"}catch(e){}var dialog=document.getElementById("wda-welcome-intro");if(!seen&&dialog&&!dialog.open)dialog.showModal()})();`;

export function WelcomeIntro() {
  const modal = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function dismiss(immediate = false) {
    const dialog = modal.current;
    if (!dialog || !dialog.open) return;
    try { sessionStorage.setItem("wda-intro-seen", "1"); } catch { /* Armazenamento opcional. */ }
    if (timer.current) clearTimeout(timer.current);
    const close = () => { dialog.close(); dialog.classList.remove("intro-leaving"); document.getElementById("conteudo")?.focus({ preventScroll: true }); };
    if (immediate || matchMedia("(prefers-reduced-motion: reduce)").matches) close();
    else { dialog.classList.add("intro-leaving"); timer.current = setTimeout(close, 1600); }
  }

  useLayoutEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("wda-intro-seen") === "1"; } catch { /* Exibe sem depender de armazenamento. */ }
    const show = () => {
      modal.current?.classList.remove("intro-leaving");
      if (!modal.current?.open) modal.current?.showModal();
      modal.current?.querySelector<HTMLButtonElement>(".intro-enter")?.focus({ preventScroll: true });
    };
    if (!seen && window.location.pathname === "/" && !window.location.hash) show();
    window.addEventListener("wda:open-intro", show);
    return () => { window.removeEventListener("wda:open-intro", show); if (timer.current) clearTimeout(timer.current); };
  }, []);

  return <><dialog id="wda-welcome-intro" ref={modal} suppressHydrationWarning className="welcome-intro" aria-labelledby="intro-title" onKeyDown={trapDialogFocus} onCancel={(event) => { event.preventDefault(); dismiss(); }}>
    <AmbientSequence />
    <div className="intro-shade" />
    <div className="intro-content">
      <span className="intro-mark" aria-label="We Do Arch" role="img" />
      <span className="eyebrow">Arquitetura e interiores · Natal, RN</span>
      <h2 id="intro-title">Espaços para viver.<br /><em>Histórias para pertencer.</em></h2>
      <p>O seu jeito de viver inspira o nosso olhar.</p>
      <Button variant="warm" className="intro-enter" onClick={() => dismiss()}>Explorar o site <ArrowRight size={20} /></Button>
      <Link href="/projetos" onClick={() => dismiss(true)} className="intro-projects">Ir direto para os projetos</Link>
    </div>
    <div className="intro-bottom"><span>We Do Arch — Arquitetura & interiores</span></div>
  </dialog><script type={typeof window === "undefined" ? "text/javascript" : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: initialIntroScript }} /></>;
}
