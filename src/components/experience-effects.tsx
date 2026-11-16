"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";

export function ExperienceEffects() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const opacity = useMotionValue(0);
  const scale = useMotionValue(1);
  const smoothX = useSpring(x, { stiffness: 180, damping: 25 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 25 });
  const smoothScale = useSpring(scale, { stiffness: 200, damping: 22 });

  useEffect(() => {
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    function move(event: PointerEvent) {
      if (!media.matches || event.pointerType !== "mouse") { opacity.set(0); return; }
      const target = event.target instanceof Element ? event.target : null;
      const editing = target?.closest("input, textarea, select, dialog");
      opacity.set(editing ? 0 : 0.65);
      x.set(event.clientX); y.set(event.clientY);
      scale.set(target?.closest("a, button, summary") ? 1.5 : 1);
    }
    const hide = () => opacity.set(0);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    media.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      media.removeEventListener("change", hide);
    };
  }, [x, y, opacity, scale]);

  return <div className="pointer-layer" aria-hidden="true"><motion.div className="pointer-halo" style={{ x: smoothX, y: smoothY, scale: smoothScale, opacity }} /></div>;
}
