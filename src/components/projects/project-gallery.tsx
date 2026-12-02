"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { openGalleryEvent } from "@/components/projects/gallery-trigger";
import type { ProjectPhoto } from "@/content/projects";
import { trapDialogFocus } from "@/lib/dialog-focus";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/effects/reveal";

const pad = (value: number) => String(value).padStart(2, "0");

// Agrupa fotos consecutivas em linhas de proporção próxima à ideal (até três por linha).
// A soma das proporções de cada linha define sua altura; o custo é a distância logarítmica.
function justifiedRows(aspects: number[], ideal = 2.6): number[][] {
  const best = [0];
  const cut = [0];
  for (let end = 1; end <= aspects.length; end++) {
    best[end] = Infinity;
    for (let start = Math.max(0, end - 3); start < end; start++) {
      const sum = aspects.slice(start, end).reduce((total, value) => total + value, 0);
      const cost = best[start] + Math.log(sum / ideal) ** 2;
      if (cost < best[end]) { best[end] = cost; cut[end] = start; }
    }
  }
  const rows: number[][] = [];
  for (let end = aspects.length; end > 0; end = cut[end]) rows.unshift(Array.from({ length: end - cut[end] }, (_, i) => cut[end] + i));
  return rows;
}

export function ProjectGallery({ photos, title, grid = true }: { photos: ProjectPhoto[]; title: string; grid?: boolean }) {
  const [view, setView] = useState({ active: 0, direction: 0 });
  const modal = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    function open(event: Event) {
      const { index, opener: trigger } = (event as CustomEvent<{ index: number; opener: HTMLButtonElement }>).detail;
      opener.current = trigger;
      setView({ active: index, direction: 0 });
      modal.current?.showModal();
    }
    window.addEventListener(openGalleryEvent, open);
    return () => window.removeEventListener(openGalleryEvent, open);
  }, []);
  const aspects = photos.map((photo) => photo.width / photo.height);
  const rows = justifiedRows(aspects);
  const change = (offset: number) => setView(({ active }) => ({ active: (active + offset + photos.length) % photos.length, direction: offset }));
  const show = (index: number) => setView(({ active }) => ({ active: index, direction: index === active ? 0 : index > active ? 1 : -1 }));
  const photo = photos[view.active];
  const neighbours = [...new Set([photos[(view.active + 1) % photos.length], photos[(view.active - 1 + photos.length) % photos.length]])].filter((item) => item !== photo);
  return <>
    {grid && <div className="gallery-rows">{rows.map((row) => {
      const sum = row.reduce((total, index) => total + aspects[index], 0);
      return <div className="gallery-row" key={row.join("-")}>{row.map((index, position) => {
        const item = photos[index];
        return <Reveal key={`${item.src}-${index}`} className="gallery-cell" delay={position * 0.1} style={{ "--aspect": aspects[index] } as CSSProperties}>
          <button className="gallery-item media-reveal" data-cursor="Ampliar" style={{ aspectRatio: `${item.width} / ${item.height}` }} aria-label={`Ampliar foto ${index + 1}: ${item.alt}`} onClick={(event) => { opener.current = event.currentTarget; setView({ active: index, direction: 0 }); modal.current?.showModal(); }}>
            <span className="media-reveal-inner"><Image src={item.src} alt={item.alt} fill quality={90} placeholder="blur" blurDataURL={item.blurDataURL} sizes={`(max-width: 600px) calc(100vw - 40px), ${Math.round((1240 * aspects[index]) / sum)}px`} style={{ objectPosition: item.position }} /></span>
            <span className="gallery-expand"><Expand size={18} strokeWidth={1.4} /></span>
          </button>
        </Reveal>;
      })}</div>;
    })}</div>}
    <dialog className="lightbox" ref={modal} aria-label={`Galeria ampliada — ${title}`} onClose={() => opener.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) modal.current?.close(); }} onKeyDown={(event) => { trapDialogFocus(event); if (event.key === "ArrowRight") { event.preventDefault(); change(1); } if (event.key === "ArrowLeft") { event.preventDefault(); change(-1); } }}>
      <div className="lightbox-top"><span className="lightbox-counter"><b>{pad(view.active + 1)}</b> / {pad(photos.length)}</span><span className="lightbox-title">{title}</span><Button size="icon" variant="ghost" aria-label="Fechar galeria" onClick={() => modal.current?.close()}><X /></Button></div>
      <div className="lightbox-image"
        onPointerDown={(event) => { swipe.current = { x: event.clientX, y: event.clientY }; }}
        onPointerUp={(event) => {
          const start = swipe.current;
          swipe.current = null;
          if (!start) return;
          const dx = event.clientX - start.x;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(event.clientY - start.y)) change(dx < 0 ? 1 : -1);
        }}>
        <Image key={photo.src} src={photo.src} alt={photo.alt} fill quality={90} sizes="95vw" placeholder="blur" blurDataURL={photo.blurDataURL} data-direction={view.direction > 0 ? "next" : view.direction < 0 ? "prev" : "none"} style={{ objectFit: "contain" }} draggable={false} />
        {/* Pré-carrega as vizinhas para a troca ser imediata. */}
        {neighbours.map((item) => <Image key={`preload-${item.src}`} src={item.src} alt="" aria-hidden="true" fill quality={90} sizes="95vw" className="lightbox-preload" />)}
      </div>
      <div className="lightbox-bottom">
        <Button size="icon" variant="ghost" aria-label="Foto anterior" onClick={() => change(-1)}><ChevronLeft /></Button>
        <div className="lightbox-meta">
          <p aria-live="polite">Foto {view.active + 1} de {photos.length}</p><span>{photo.alt}</span>
          {photos.length > 1 && <div className="lightbox-thumbs">{photos.map((item, index) => <button key={item.src} type="button" aria-label={`Ver foto ${index + 1}`} aria-current={index === view.active ? "true" : undefined} onClick={() => show(index)}><Image src={item.src} alt="" fill sizes="64px" quality={75} style={{ objectPosition: item.position }} /></button>)}</div>}
        </div>
        <Button size="icon" variant="ghost" aria-label="Próxima foto" onClick={() => change(1)}><ChevronRight /></Button>
      </div>
    </dialog>
  </>;
}
