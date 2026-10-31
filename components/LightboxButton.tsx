"use client";

import type { ReactNode } from "react";
import { useUI } from "./UIProvider";

type Props = { src: string; alt: string; className?: string; label: string; children: ReactNode };

/** Wraps an image so tapping it opens the full-size lightbox. */
export default function LightboxButton({ src, alt, className, label, children }: Props) {
  const { openLightbox } = useUI();
  return (
    <button type="button" className={className} aria-label={label} onClick={() => openLightbox(src, alt)}>
      {children}
    </button>
  );
}
