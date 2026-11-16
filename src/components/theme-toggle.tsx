"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

const subscribe = (callback: () => void) => {
  window.addEventListener("themechange", callback);
  return () => window.removeEventListener("themechange", callback);
};
const getSnapshot = () => document.documentElement.dataset.theme === "dark";

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, () => false);
  function toggle() {
    const theme = dark ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("wda-theme", theme); } catch { /* Tema funciona mesmo sem armazenamento. */ }
    window.dispatchEvent(new Event("themechange"));
  }
  return <Button size="icon" variant="ghost" className="theme-toggle" onClick={toggle} aria-label={`Ativar tema ${dark ? "claro" : "escuro"}`}>
    {dark ? <Sun size={18} strokeWidth={1.4} /> : <Moon size={18} strokeWidth={1.4} />}
  </Button>;
}
