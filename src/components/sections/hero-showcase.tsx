"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { AmbientFilm } from "@/components/sections/ambient-film";
import { ambientFilms as scenes } from "@/content/ambient-film";

// Tempo de cada atmosfera na reprodução automática.
const sceneMs = 6500;
const pad = (value: number) => String(value).padStart(2, "0");

type SceneState = { active: number; previous: number; direction: 1 | -1; manual: boolean };
function move(state: SceneState, index: number, direction: 1 | -1, manual: boolean): SceneState {
  const active = (index + scenes.length) % scenes.length;
  return active === state.active ? state : { active, previous: state.active, direction, manual: manual || state.manual };
}

export function HeroShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const hold = useRef({ hover: false, focus: false });
  const [scene, setScene] = useState<SceneState>({ active: 0, previous: -1, direction: 1, manual: false });
  const [paused, setPaused] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const targetY = useTransform(scrollYProgress, [0, 1], [-14, 14]);
  const y = useSpring(targetY, { stiffness: 80, damping: 28, restDelta: 0.01 });
  const current = scenes[scene.active];

  const go = (index: number, direction: 1 | -1) => setScene((state) => move(state, index, direction, true));

  // Reprodução automática: pausa fora da tela, em segundo plano, com a apresentação aberta,
  // sob o cursor ou foco, por escolha da pessoa e com movimento reduzido.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let elapsed = 0;
    let last = performance.now();
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0.3 });
    observer.observe(element);
    element.style.setProperty("--hero-progress", "0");
    function tick(now: number) {
      const delta = now - last;
      last = now;
      const running = !paused && !reduced.matches && inView && !document.hidden && !hold.current.hover && !hold.current.focus && !document.querySelector("dialog[open]");
      if (running) {
        elapsed += delta;
        element!.style.setProperty("--hero-progress", Math.min(1, elapsed / sceneMs).toFixed(4));
        if (elapsed >= sceneMs) {
          setScene((state) => move(state, state.active + 1, 1, false));
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [scene.active, paused]);

  return <div className="hero-visual" ref={ref} role="region" aria-roledescription="carrossel" aria-label="Atmosferas de arquitetura" data-paused={paused}
    onPointerEnter={(event) => { if (event.pointerType === "mouse") hold.current.hover = true; }}
    onPointerLeave={() => { hold.current.hover = false; }}
    onFocus={() => { hold.current.focus = true; }}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) hold.current.focus = false; }}
    onKeyDown={(event) => {
      if (event.key === "ArrowRight") { event.preventDefault(); go(scene.active + 1, 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(scene.active - 1, -1); }
    }}>
    <div className="hero-photo" data-direction={scene.direction > 0 ? "next" : "prev"} data-initial={scene.previous === -1}>
      <motion.div className="hero-parallax" style={{ y }}>
        {scenes.map((item, index) => <div key={item.id} className="hero-scene" aria-hidden={index !== scene.active}
          data-state={index === scene.active ? "active" : index === scene.previous ? "leaving" : "idle"}>
          <div className="hero-scene-media">
            <AmbientFilm film={item} enabled={index === scene.active} priority={index === 0} sizes="(max-width: 800px) calc(100vw - 48px), (max-width: 1100px) 56vw, 700px" />
          </div>
        </div>)}
      </motion.div>
    </div>
    <div className="hero-caption">
      <div className="hero-caption-text">
        <span className="hero-counter" aria-hidden="true"><b>{pad(scene.active + 1)}</b>/{pad(scenes.length)}</span>
        <span className="hero-scene-title" key={current.id} aria-live={scene.manual ? "polite" : "off"}>{current.caption}</span>
      </div>
      <div className="hero-scene-controls">
        <div className="hero-progress">
          {scenes.map((item, index) => <button key={item.id} type="button" className="hero-progress-step" aria-label={`Ir para a atmosfera ${index + 1}: ${item.caption}`} aria-current={index === scene.active ? "true" : undefined} onClick={() => go(index, index > scene.active ? 1 : -1)}><span /></button>)}
        </div>
        <Button size="icon" variant="ghost" aria-label="Atmosfera anterior" onClick={() => go(scene.active - 1, -1)}><ArrowLeft size={18} /></Button>
        <Button size="icon" variant="ghost" aria-label={paused ? "Retomar apresentação automática" : "Pausar apresentação automática"} aria-pressed={paused} className="hero-pause" onClick={() => setPaused((value) => !value)}>{paused ? <Play size={15} /> : <Pause size={15} />}</Button>
        <Button size="icon" variant="ghost" aria-label="Próxima atmosfera" onClick={() => go(scene.active + 1, 1)}><ArrowRight size={18} /></Button>
      </div>
    </div>
  </div>;
}
