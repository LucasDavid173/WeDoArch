"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Brand } from "@/components/layout/brand";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { trapDialogFocus } from "@/lib/dialog-focus";
import { Button } from "@/components/ui/button";

const links = [{ href: "/projetos", label: "Projetos" }, { href: "/estudio", label: "O estúdio" }, { href: "/#nosso-olhar", label: "Nosso olhar" }];

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    let previous: boolean | undefined;
    let lastY = window.scrollY;
    function update() {
      const element = header.current;
      if (!element) return;
      const y = window.scrollY;
      const scrolled = y > 48;
      if (previous !== scrolled) element.dataset.scrolled = String(scrolled);
      previous = scrolled;
      // Some ao descer e volta ao subir; permanece visível com foco ou menu aberto.
      const engaged = element.contains(document.activeElement) || !!menu.current?.open;
      if (y < 160 || y < lastY - 6 || engaged) element.dataset.hidden = "false";
      else if (y > lastY + 6) element.dataset.hidden = "true";
      if (Math.abs(y - lastY) > 6) lastY = y;
    }
    const element = header.current;
    update();
    window.addEventListener("scroll", update, { passive: true });
    element?.addEventListener("focusin", update);
    return () => { window.removeEventListener("scroll", update); element?.removeEventListener("focusin", update); };
  }, []);
  function close() { menu.current?.close(); }
  return <header className="site-header" ref={header}>
    <div className="header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Navegação principal">
        {links.map(({ href, label }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "true" : undefined}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <Button asChild variant="outline" className="header-contact"><Link href="/contato">Vamos conversar <ArrowUpRight size={17} /></Link></Button>
        <Button ref={trigger} variant="ghost" size="icon" className="menu-trigger" aria-label="Abrir menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><Menu size={24} strokeWidth={1.3} /></Button>
      </div>
    </div>
    <dialog ref={menu} className="mobile-menu" aria-labelledby="menu-title" onKeyDown={trapDialogFocus} onClick={(event) => { if (event.target === event.currentTarget) close(); }} onClose={() => trigger.current?.focus()}>
      <div className="mobile-menu-top"><span id="menu-title" className="eyebrow">Explore a We Do Arch</span><Button variant="ghost" size="icon" aria-label="Fechar menu" onClick={close}><X size={25} /></Button></div>
      <nav aria-label="Navegação mobile">{[...links, { href: "/contato", label: "Vamos conversar" }].map(({ href, label }) => <Link key={href} href={href} onClick={close}>{label}<ArrowUpRight size={24} strokeWidth={1} /></Link>)}</nav>
      <p className="menu-location">Arquitetura e interiores<br />Natal, Rio Grande do Norte</p>
    </dialog>
  </header>;
}
