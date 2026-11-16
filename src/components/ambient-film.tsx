"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ambientFilms, type AmbientFilmSource } from "@/content/ambient-film";

export function AmbientFilm({ film = ambientFilms[0], enabled = true, priority = false, sizes = "100vw", onAdvance }: { film?: AmbientFilmSource; enabled?: boolean; priority?: boolean; sizes?: string; onAdvance?: () => void }) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const advanced = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = video.current;
    const wrapper = container.current;
    if (!element || !wrapper) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let inView = false;
    let disposed = false;
    const dialog = wrapper.closest("dialog");
    if (enabled) {
      advanced.current = false;
      if (element.readyState > 0) element.currentTime = 0;
    }

    function sync() {
      if (!element || disposed) return;
      const foreground = dialog ? dialog.open : !document.querySelector("dialog[open]");
      const allowed = !media.matches && !connection?.saveData;
      if (!enabled || !inView || document.hidden || !foreground || !allowed) {
        element.pause();
        return;
      }
      if (!element.getAttribute("src")) {
        element.src = matchMedia("(max-width: 800px)").matches ? film.mobileSrc : film.src;
        element.load();
      }
      if (element.paused) void element.play().catch(() => { /* O poster continua visível se o navegador bloquear autoplay. */ });
    }
    const observer = new IntersectionObserver((entries) => { inView = entries.some((entry) => entry.isIntersecting); sync(); }, { threshold: 0.05 });
    observer.observe(wrapper);
    const dialogs = new MutationObserver(sync);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect(); dialogs.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      element.pause();
    };
  }, [enabled, film]);

  return <div className="ambient-film" ref={container} data-ready={ready} data-film={film.id}>
    <Image src={film.poster} alt="" aria-hidden="true" fill priority={priority} sizes={sizes} className="ambient-film-poster" />
    <video ref={video} className="ambient-film-video" muted loop playsInline preload="none" poster={film.poster} aria-hidden="true" tabIndex={-1} disablePictureInPicture disableRemotePlayback
      onPlaying={() => setReady(true)}
      onError={() => setReady(false)}
      onTimeUpdate={({ currentTarget }) => {
        if (enabled && onAdvance && !advanced.current && !currentTarget.paused && currentTarget.duration - currentTarget.currentTime <= 1.8) {
          advanced.current = true;
          onAdvance();
        }
      }}
    />
  </div>;
}

export function AmbientSequence() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  return <div className="ambient-sequence" aria-hidden="true">
    {ambientFilms.map((film, index) => <motion.div className="ambient-scene" key={film.id} data-active={index === active} initial={false} animate={{ opacity: index === active ? 1 : 0 }} transition={{ duration: reduced ? 0 : 1.8, ease: "linear" }}>
      <AmbientFilm film={film} enabled={index === active} onAdvance={() => setActive((current) => (current + 1) % ambientFilms.length)} />
    </motion.div>)}
  </div>;
}
