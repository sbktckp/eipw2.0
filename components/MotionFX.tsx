"use client";

import { useEffect } from "react";
import { siteConfig } from "@/lib/config";

const TILT = ".tile, .ticket, .person, [data-tilt]";

/**
 * Global motion layer: scroll progress bar, hero parallax ("the sun sets as you scroll"),
 * desktop pointer effects (tilt, magnetic buttons, hero glow) and the tab-title nudge.
 * Everything is skipped for users who prefer reduced motion.
 */
export default function MotionFX() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const hero = document.querySelector<HTMLElement>(".hero");

    // ---- scroll progress + hero parallax ----
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
      if (hero && !reduce) {
        const p = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
        hero.style.setProperty("--p", p.toFixed(3));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // ---- desktop pointer effects ----
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = e.target as Element;

      const t = el.closest<HTMLElement>(TILT);
      if (t) {
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        t.style.setProperty("--ry", `${(px * 7).toFixed(2)}deg`);
        t.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
      }

      const b = el.closest<HTMLElement>(".btn");
      if (b) {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--mx", `${((e.clientX - (r.left + r.width / 2)) * 0.18).toFixed(1)}px`);
        b.style.setProperty("--my", `${((e.clientY - (r.top + r.height / 2)) * 0.3).toFixed(1)}px`);
      }

      const h = el.closest<HTMLElement>(".hero");
      if (h) {
        const r = h.getBoundingClientRect();
        h.style.setProperty("--gx", `${e.clientX - r.left}px`);
        h.style.setProperty("--gy", `${e.clientY - r.top}px`);
      }
    };
    const onOut = (e: PointerEvent) => {
      const el = e.target as Element;
      const next = e.relatedTarget as Node | null;
      const t = el.closest<HTMLElement>(TILT);
      if (t && !t.contains(next)) {
        t.style.removeProperty("--rx");
        t.style.removeProperty("--ry");
      }
      const b = el.closest<HTMLElement>(".btn");
      if (b && !b.contains(next)) {
        b.style.removeProperty("--mx");
        b.style.removeProperty("--my");
      }
    };
    if (fine && !reduce) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onOut);
    }

    // ---- tab-title nudge: gently calls people back ----
    const original = document.title;
    const onVisibility = () => {
      if (document.hidden) {
        const days = Math.ceil((new Date(siteConfig.eventStart).getTime() - Date.now()) / 864e5);
        document.title = days > 0 ? `${days} days to go! 🐨 Come back to EIPW 2.0` : "EIPW 2.0 is live! 🎉 Come debate";
      } else {
        document.title = original;
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("visibilitychange", onVisibility);
      document.title = original;
    };
  }, []);

  return (
    <div className="progress" aria-hidden="true">
      <i />
    </div>
  );
}
