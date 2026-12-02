"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export function Reveal({ children, className = "", delay = 0, style }: { children: ReactNode; className?: string; delay?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    function show(immediate = false) {
      if (!element) return;
      if (immediate) element.style.transition = "none";
      else void getComputedStyle(element).opacity;
      element.dataset.reveal = "visible";
      observer?.unobserve(element);
    }
    // O HTML é legível sem JavaScript. Só preparamos elementos abaixo da tela.
    if (!media.matches && element.getBoundingClientRect().top >= window.innerHeight - 24) {
      element.dataset.reveal = "waiting";
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) show();
      }, { threshold: 0.04, rootMargin: "0px 0px -24px 0px" });
      observer.observe(element);
    } else show(true);
    const focus = () => show(true);
    const preference = () => { if (media.matches) show(true); };
    element.addEventListener("focusin", focus);
    media.addEventListener("change", preference);
    return () => {
      observer?.disconnect();
      element.removeEventListener("focusin", focus);
      media.removeEventListener("change", preference);
    };
  }, []);
  return <div ref={ref} className={`reveal ${className}`.trim()} style={{ ...style, "--reveal-delay": `${delay}s` } as CSSProperties}>{children}</div>;
}
