"use client";

import { useEffect, useState } from "react";
import { HOME } from "@/lib/config";
import ActionLink from "./ActionLink";
import ScheduleButton from "./ScheduleButton";
import Wheel from "./Wheel";

const links = [
  ["About", `${HOME}#about`],
  ["Details", `${HOME}#details`],
  ["Ways in", `${HOME}#join`],
  ["CAP", `${HOME}#cap`],
  ["FAQ", `${HOME}#faq`],
  ["Contact", `${HOME}#contact`],
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Scroll-spy: highlight the section currently in the middle of the screen.
  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector<HTMLElement>(`#${href.split("#")[1]}`))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
        <a className="brand" href={HOME} aria-label="EIPW 2.0 home" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand-logo" src="/logo.png" alt="" width={36} height={36} />
          <span>
            EIPW <b>2.0</b>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map(([label, href]) => (
            <a key={href} href={href} aria-current={`${HOME}${active}` === href ? "true" : undefined}>
              {label}
            </a>
          ))}
        </nav>

        <ActionLink kind="register" className="btn btn-rust nav-cta">
          Register <span aria-hidden="true">↗</span>
        </ActionLink>

        <button
          type="button"
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </header>

      <div id="mobile-menu" className={`menu${open ? " open" : ""}`} inert={!open}>
        <Wheel className="menu-wheel" />
        <nav className="menu-links" aria-label="Mobile">
          {links.map(([label, href], i) => (
            <a
              key={href}
              href={href}
              onClick={close}
              aria-current={`${HOME}${active}` === href ? "true" : undefined}
              style={{ transitionDelay: `${open ? 80 + i * 55 : 0}ms` }}
            >
              <small>{String(i + 1).padStart(2, "0")}</small>
              {label}
            </a>
          ))}
        </nav>
        <div className="menu-cta">
          <ActionLink kind="register" className="btn btn-rust" onClick={close}>
            Reg <span aria-hidden="true">↗</span>
          </ActionLink>
          <ActionLink kind="iasa" className="btn btn-amber" onClick={close}>
            IA / SA <span aria-hidden="true">↗</span>
          </ActionLink>
          <ScheduleButton className="btn btn-ghost" onClick={close}>
            Schedule
          </ScheduleButton>
        </div>
        <p className="menu-foot">5th – 6th December 2026 · Online · BPD</p>
      </div>
    </>
  );
}
