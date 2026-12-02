"use client";

import type { ReactNode } from "react";

export const openGalleryEvent = "wda:open-gallery";

// Permite que a capa (renderizada no servidor) abra a galeria ampliada na foto certa.
export function GalleryTrigger({ index, label, className, children }: { index: number; label: string; className?: string; children: ReactNode }) {
  return <button type="button" className={className} data-cursor="Ampliar" aria-label={label} onClick={(event) => {
    window.dispatchEvent(new CustomEvent(openGalleryEvent, { detail: { index, opener: event.currentTarget } }));
  }}>{children}</button>;
}
