"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AmbientFilm } from "./ambient-film";
import { ambientFilms as scenes } from "@/content/ambient-film";

export function HeroShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const targetY = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const y = useSpring(targetY, { stiffness: 80, damping: 28, restDelta: 0.01 });
  const scene = scenes[active];
  function change(direction: number) { setActive((index) => (index + direction + scenes.length) % scenes.length); }
  return <div className="hero-visual" ref={ref} role="region" aria-label="Atmosferas de arquitetura" onKeyDown={(event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); change(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); change(-1); }
  }}>
    <div className="hero-photo">
      {scenes.map((item, index) => <motion.div key={item.src} className="hero-scene" aria-hidden={index !== active} initial={false} animate={{ opacity: index === active ? 1 : 0 }} transition={{ duration: reduced ? 0 : 1.8, ease: "linear" }} style={{ y: reduced ? 0 : y }}>
        <AmbientFilm film={item} enabled={index === active} priority={index === 0} sizes="(max-width: 800px) calc(100vw - 40px), 56vw" />
      </motion.div>)}
    </div>
    <div className="hero-caption"><span className="hero-scene-title" aria-live="polite">{scene.caption}</span><div className="hero-scene-controls"><Button size="icon" variant="ghost" aria-label="Atmosfera anterior" onClick={() => change(-1)}><ArrowLeft size={20} /></Button><span className="hero-scene-dots" aria-hidden="true">{scenes.map((item, index) => <span key={item.src} className={index === active ? "is-active" : undefined} />)}</span><Button size="icon" variant="ghost" aria-label="Próxima atmosfera" onClick={() => change(1)}><ArrowRight size={20} /></Button></div></div>
  </div>;
}
