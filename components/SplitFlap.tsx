"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ?/&";

/** Station departure-board text: letters flip through random glyphs before settling, left to right. */
export default function SplitFlap({ text, className = "" }: { text: string; className?: string }) {
  const [shown, setShown] = useState(text);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    let frame = 0;
    const id = window.setInterval(() => {
      frame++;
      setShown(
        text
          .split("")
          .map((ch, i) => (ch === " " || frame > 3 + i * 0.7 ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join(""),
      );
      if (frame > 4 + text.length * 0.7) {
        window.clearInterval(id);
        setShown(text);
      }
    }, 42);
    return () => window.clearInterval(id);
  }, [text]);

  return (
    <p className={`flap ${className}`} aria-live="polite">
      <span className="sr-only">{text}</span>
      {/* Group letters by word so lines only ever break between words. Spaces never scramble, so word lengths stay stable. */}
      {shown.split(" ").map((word, w) => (
        <span key={w} className="flap-word" aria-hidden="true">
          {word.split("").map((ch, i) => (
            <span key={i} className="flap-ch">
              {ch}
            </span>
          ))}
        </span>
      ))}
    </p>
  );
}
