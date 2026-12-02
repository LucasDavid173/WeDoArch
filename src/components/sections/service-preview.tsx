"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { MediaPhoto } from "@/content/media";

const noop = () => () => {};

// Prévia flutuante que acompanha o cursor sobre as linhas de serviço (apenas mouse,
// sem movimento reduzido). Decorativa: o conteúdo das linhas não depende dela.
export function ServicePreview({ images }: { images: (MediaPhoto & { alt: string })[] }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const client = useSyncExternalStore(noop, () => true, () => false);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 260, damping: 30, mass: 0.6 });
  const smoothY = useSpring(y, { stiffness: 260, damping: 30, mass: 0.6 });
  const rotate = useSpring(useTransform(useVelocity(x), [-1800, 0, 1800], [-7, 0, 7]), { stiffness: 200, damping: 24 });

  useEffect(() => {
    const list = anchor.current?.parentElement;
    if (!list) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    function move(event: PointerEvent) {
      if (!fine.matches || event.pointerType !== "mouse") { setActive(null); return; }
      const row = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-preview]") : null;
      setActive(row ? Number(row.dataset.preview) : null);
      x.set(event.clientX);
      y.set(event.clientY);
    }
    const leave = () => setActive(null);
    list.addEventListener("pointermove", move, { passive: true });
    list.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", leave, { passive: true });
    return () => {
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", leave);
    };
  }, [x, y]);

  return <span ref={anchor} className="service-preview-anchor" aria-hidden="true">
    {client && createPortal(<motion.div className="service-preview" aria-hidden="true" data-visible={active !== null} style={{ x: smoothX, y: smoothY, rotate }}>
      {images.map((image, index) => <Image key={image.src} src={image.src} alt={image.alt} fill sizes="300px" quality={75} data-active={index === active} />)}
    </motion.div>, document.body)}
  </span>;
}
