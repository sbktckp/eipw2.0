"use client";

import { useEffect, useRef } from "react";

type Props = { image: { src: string; alt: string } | null; onClose: () => void };

export default function Lightbox({ image, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!image) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [image, onClose]);

  if (!image) return null;
  return (
    <div
      className="modal lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt || "Poster"}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} className="modal-x" onClick={onClose} aria-label="Close">
        ×
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image.src} alt={image.alt} />
    </div>
  );
}
