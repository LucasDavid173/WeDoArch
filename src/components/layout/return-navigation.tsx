"use client";

import { ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { observeInternalHistory, previousInternalPage, restoreInternalScroll } from "@/lib/internal-history";

export function ReturnNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    let disposed = false;
    let stop: (() => void) | undefined;
    // Instala após os efeitos do roteador, inclusive no remount do Strict Mode.
    queueMicrotask(() => { if (!disposed) stop = observeInternalHistory(); });
    return () => { disposed = true; stop?.(); };
  }, []);
  useLayoutEffect(() => {
    const frame = requestAnimationFrame(restoreInternalScroll);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  if (pathname === "/") return null;
  return <div className={`container return-navigation${pathname === "/privacidade" ? " return-navigation--reading" : ""}`}>
    <button type="button" className="return-link" aria-label="Voltar à página anterior" onClick={() => {
      if (previousInternalPage()) router.back();
      else router.replace("/");
    }}><ArrowLeft size={16} strokeWidth={1.4} aria-hidden="true" /><span>Voltar</span></button>
  </div>;
}
