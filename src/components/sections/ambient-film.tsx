"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ambientAdvanceMs, ambientFilms, type AmbientFilmSource } from "@/content/ambient-film";

export function AmbientFilm({ film = ambientFilms[0], enabled = true, priority = false, sizes = "100vw", presentation = false, onAdvance }: { film?: AmbientFilmSource; enabled?: boolean; priority?: boolean; sizes?: string; presentation?: boolean; onAdvance?: () => void }) {
  const container = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const advanced = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = video.current;
    const wrapper = container.current;
    if (!wrapper) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = matchMedia("(max-width: 800px) and (max-aspect-ratio: 3/4)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let inView = false;
    let disposed = false;
    const dialog = wrapper.closest("dialog");
    let photoTimer: ReturnType<typeof setTimeout> | null = null;
    let remaining = ambientAdvanceMs;
    let started = 0;
    if (enabled) {
      advanced.current = false;
      if (element && element.readyState > 0) element.currentTime = 0;
    }

    function pausePhoto() {
      if (photoTimer === null) return;
      clearTimeout(photoTimer);
      photoTimer = null;
      remaining = Math.max(0, remaining - (performance.now() - started));
    }

    function sync() {
      if (disposed) return;
      const foreground = dialog ? dialog.open : !document.querySelector("dialog[open]");
      const allowed = !media.matches && !connection?.saveData;
      if (!enabled || !inView || document.hidden || !foreground || !allowed) {
        element?.pause();
        pausePhoto();
        return;
      }
      if (presentation && mobile.matches && element) {
        pausePhoto();
        if (!element.getAttribute("src")) {
          element.src = film.mobileSrc;
          element.load();
        }
        if (element.paused) void element.play().catch(() => { /* O poster permanece como fallback. */ });
      } else {
        element?.pause();
        if (onAdvance && !advanced.current && photoTimer === null) {
          started = performance.now();
          photoTimer = setTimeout(() => {
            photoTimer = null;
            advanced.current = true;
            onAdvance();
          }, remaining);
        }
      }
    }
    const observer = new IntersectionObserver((entries) => { inView = entries.some((entry) => entry.isIntersecting); sync(); }, { threshold: 0.05 });
    observer.observe(wrapper);
    const dialogs = new MutationObserver(sync);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
    media.addEventListener("change", sync);
    mobile.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect(); dialogs.disconnect();
      media.removeEventListener("change", sync);
      mobile.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      element?.pause();
      pausePhoto();
    };
  }, [enabled, film, onAdvance, presentation]);

  return <div className={`ambient-film${presentation ? " ambient-film-presentation" : ""}`} ref={container} data-ready={ready} data-film={film.id}>
    <Image src={film.photo.src} alt={film.photo.alt} fill preload={priority} sizes={sizes} quality={90} placeholder="blur" blurDataURL={film.photo.blurDataURL} className="ambient-film-photo" style={{ objectPosition: film.photo.position }} />
    {presentation && <><Image src={film.poster} alt="" aria-hidden="true" fill sizes={sizes} quality={90} className="ambient-film-poster" />
    <video ref={video} className="ambient-film-video" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} disablePictureInPicture disableRemotePlayback
      onPlaying={() => setReady(true)}
      onError={() => setReady(false)}
      onTimeUpdate={({ currentTarget }) => {
        if (enabled && onAdvance && !advanced.current && !currentTarget.paused && currentTarget.duration - currentTarget.currentTime <= 1.8) {
          advanced.current = true;
          onAdvance();
        }
      }}
    /></>}
  </div>;
}

export function AmbientSequence() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const advance = useCallback(() => setActive((current) => (current + 1) % ambientFilms.length), []);
  return <div className="ambient-sequence" aria-hidden="true">
    {ambientFilms.map((film, index) => <motion.div className="ambient-scene" key={film.id} data-active={index === active} initial={false} animate={{ opacity: index === active ? 1 : 0 }} transition={{ duration: reduced ? 0 : 1.8, ease: "linear" }}>
      <AmbientFilm film={film} enabled={index === active} presentation onAdvance={advance} />
    </motion.div>)}
  </div>;
}
