"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import type { ProjectPhoto } from "@/content/projects";
import { trapDialogFocus } from "@/lib/dialog-focus";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";

export function ProjectGallery({ photos, title }: { photos: ProjectPhoto[]; title: string }) {
  const [active, setActive] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const change = (direction: number) => setActive((index) => (index + direction + photos.length) % photos.length);
  return <>
    <div className="gallery-grid">{photos.map((photo, index) => <Reveal key={`${photo.src}-${index}`} delay={index === 0 ? 0 : ((index - 1) % 2) * 0.1}><button className="gallery-item" aria-label={`Ampliar foto ${index + 1}: ${photo.alt}`} onClick={(event) => { opener.current = event.currentTarget; setActive(index); modal.current?.showModal(); }}><Image src={photo.src} alt={photo.alt} fill sizes={index === 0 ? "100vw" : "(max-width: 700px) 100vw, 50vw"} /><span className="gallery-expand"><Expand size={20} strokeWidth={1.4} /></span></button></Reveal>)}</div>
    <dialog className="lightbox" ref={modal} aria-label={`Galeria ampliada — ${title}`} onClose={() => opener.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) modal.current?.close(); }} onKeyDown={(event) => { trapDialogFocus(event); if (event.key === "ArrowRight") { event.preventDefault(); change(1); } if (event.key === "ArrowLeft") { event.preventDefault(); change(-1); } }}>
      <div className="lightbox-top"><span>{title}</span><Button size="icon" variant="ghost" aria-label="Fechar galeria" onClick={() => modal.current?.close()}><X /></Button></div>
      <div className="lightbox-image"><Image key={photos[active].src} src={photos[active].src} alt={photos[active].alt} fill sizes="95vw" style={{ objectFit: "contain" }} /></div>
      <div className="lightbox-bottom"><Button size="icon" variant="ghost" aria-label="Foto anterior" onClick={() => change(-1)}><ChevronLeft /></Button><div aria-live="polite"><p>Foto {active + 1} de {photos.length}</p><span>{photos[active].alt}</span></div><Button size="icon" variant="ghost" aria-label="Próxima foto" onClick={() => change(1)}><ChevronRight /></Button></div>
    </dialog>
  </>;
}
