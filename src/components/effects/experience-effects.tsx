"use client";

import { motion, useMotionValue, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";

type CursorState = { mode: "idle" | "link" | "label" | "hidden"; label: string };

export function ExperienceEffects() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const smoothY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });
  const [cursor, setCursor] = useState<CursorState>({ mode: "hidden", label: "" });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = (next: CursorState) => setCursor((current) => current.mode === next.mode && current.label === next.label ? current : next);
    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== "mouse") { update({ mode: "hidden", label: "" }); return; }
      const target = event.target instanceof Element ? event.target : null;
      x.set(event.clientX);
      y.set(event.clientY);
      if (target?.closest("input, textarea, select, dialog")) return update({ mode: "hidden", label: "" });
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      if (labelled?.dataset.cursor) return update({ mode: "label", label: labelled.dataset.cursor });
      update({ mode: target?.closest("a, button, summary, label") ? "link" : "idle", label: "" });
    }
    const hide = () => update({ mode: "hidden", label: "" });
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    media.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      media.removeEventListener("change", hide);
    };
  }, [x, y]);

  return <>
    <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: progress }} />
    <div className="pointer-layer" aria-hidden="true">
      <motion.div className="pointer-halo" data-mode={cursor.mode} style={{ x: smoothX, y: smoothY }}>
        <span className="pointer-label">{cursor.label}</span>
      </motion.div>
    </div>
  </>;
}
