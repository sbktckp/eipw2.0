"use client";

import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  as?: "div" | "article" | "p" | "h1" | "h2" | "h3" | "li" | "section";
  className?: string;
  delay?: number;
  style?: CSSProperties;
  children: ReactNode;
};

/** Fades/slides children in once, the first time they scroll into view. */
export default function Reveal({ as = "div", className = "", delay = 0, style, children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `reveal${shown ? " in" : ""}${className ? " " + className : ""}`,
      style: { ...style, transitionDelay: delay ? `${delay}ms` : undefined },
    },
    children,
  );
}
