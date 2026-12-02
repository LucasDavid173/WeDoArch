"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";

const subscribe = (callback: () => void) => {
  window.addEventListener("themechange", callback);
  return () => window.removeEventListener("themechange", callback);
};
const getSnapshot = () => document.documentElement.dataset.theme === "dark";
type TransitionDocument = Document & { startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> } };

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, () => false);
  function apply(theme: "light" | "dark") {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("wda-theme", theme); } catch { /* Tema funciona mesmo sem armazenamento. */ }
    window.dispatchEvent(new Event("themechange"));
  }
  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const theme = dark ? "light" : "dark";
    const doc = document as TransitionDocument;
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) { apply(theme); return; }
    // O novo tema se expande em círculo a partir do botão.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const root = document.documentElement;
    root.dataset.themeTransition = "true";
    const transition = doc.startViewTransition(() => flushSync(() => apply(theme)));
    transition.ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, { duration: 750, easing: "cubic-bezier(.65, 0, .35, 1)", pseudoElement: "::view-transition-new(root)" });
    }).catch(() => {});
    transition.finished.finally(() => { delete root.dataset.themeTransition; });
  }
  return <Button size="icon" variant="ghost" className="theme-toggle" onClick={toggle} aria-label={`Ativar tema ${dark ? "claro" : "escuro"}`}>
    {dark ? <Sun size={18} strokeWidth={1.4} /> : <Moon size={18} strokeWidth={1.4} />}
  </Button>;
}
