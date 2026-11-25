"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import Image from "next/image";

type Props = { src: string; alt: string; children: ReactNode };

/** The CAP collage. Tapping it expands the detailed panel underneath. */
export default function CapToggle({ src, alt, children }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 320);
  };

  return (
    <>
      <button
        type="button"
        className={`cap-collage${open ? " is-open" : ""}`}
        aria-expanded={open}
        aria-controls={id}
        onClick={toggle}
      >
        <span className="cc-frame">
          <Image src={src} alt={alt} width={1000} height={1000} sizes="(max-width: 900px) 92vw, 620px" priority={false} />
        </span>
        <span className="cc-cta">
          {open ? "Hide panel details" : "Tap to meet all four CAPs"}
          <i aria-hidden="true">{open ? "↑" : "↓"}</i>
        </span>
      </button>

      <div id={id} ref={panel} className={`cap-more${open ? " is-open" : ""}`} inert={!open}>
        <div className="cap-more-in">
          <div className="cap-stage">{children}</div>
          <button type="button" className="cap-close" onClick={toggle}>
            Collapse panel <i aria-hidden="true">↑</i>
          </button>
        </div>
      </div>
    </>
  );
}
