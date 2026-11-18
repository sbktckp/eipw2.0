"use client";

import { useEffect } from "react";

/** Progressive enhancement only: spotlight, tilt, reveal-on-scroll, count-up, typewriter. Content is server-rendered. */
export default function Fx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".sx");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("sx-js");

    const move = (e: PointerEvent) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move);

    const tilts = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));
    const cleanups: (() => void)[] = [];
    if (!reduce) {
      tilts.forEach((el) => {
        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(0)`;
          el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
          el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
        };
        const onLeave = () => (el.style.transform = "");
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        });
      });
    }

    const counters = (el: HTMLElement) => {
      const to = Number(el.dataset.to ?? 0);
      if (reduce) return void (el.textContent = String(to));
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1400);
        el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add("in");
          en.target.querySelectorAll<HTMLElement>("[data-to]").forEach(counters);
          io.unobserve(en.target);
        }),
      { threshold: 0.15 },
    );
    root.querySelectorAll(".sx-rv").forEach((n) => io.observe(n));

    // typewriter
    const tw = root.querySelector<HTMLElement>("[data-type]");
    let timer: number | undefined;
    if (tw && !reduce) {
      const words = (tw.dataset.type ?? "").split("|");
      let w = 0,
        c = 0,
        del = false;
      const step = () => {
        const word = words[w];
        c += del ? -1 : 1;
        tw.textContent = word.slice(0, c);
        let d = del ? 35 : 80;
        if (!del && c === word.length) ((del = true), (d = 1400));
        else if (del && c === 0) ((del = false), (w = (w + 1) % words.length), (d = 300));
        timer = window.setTimeout(step, d);
      };
      step();
    }

    return () => {
      window.removeEventListener("pointermove", move);
      cleanups.forEach((f) => f());
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  return null;
}
