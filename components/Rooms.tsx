"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import ActionLink from "./ActionLink";
import SplitFlap from "./SplitFlap";
import { useUI } from "./UIProvider";

type Room = {
  key: string;
  board: string; // departure-board headline (caps)
  chip: string;
  title: ReactNode;
  status: "open" | "info" | "closed";
  statusText: string;
  poster: string;
  posterAlt: string;
  body: ReactNode;
  actions: ReactNode;
};

const letter = (i: number) => String.fromCharCode(65 + i);

/** "Pick your room": every way into EIPW as one swipeable deck, instead of four stacked blocks. */
export default function Rooms() {
  const { openLightbox } = useUI();
  const track = useRef<HTMLDivElement>(null);
  const target = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [teamClosed, setTeamClosed] = useState(false);

  // Decided on the client so the static page doesn't freeze the build-time date.
  useEffect(() => setTeamClosed(Date.now() > Date.parse(siteConfig.teamClosesAt)), []);

  const { breaks, major } = siteConfig.novice;

  const rooms: Room[] = [
    {
      key: "partner",
      board: "NEED A PARTNER?",
      chip: "Partner",
      title: (
        <>
          No partner? <em>We&rsquo;ll find one.</em>
        </>
      ),
      status: "open",
      statusText: "Form open",
      poster: "/assets/teammate-finder-poster.jpg",
      posterAlt: "EIPW 2.0 Teammate Finder Form poster",
      body: (
        <>
          <p>
            Fill out the Teammate Finder Form and we&rsquo;ll pair you with a fellow debater, so nobody misses EIPW
            for lack of a teammate.
          </p>
          <ol className="g-steps">
            <li>Find &amp; confirm your partner here</li>
            <li>Then register as a team</li>
          </ol>
        </>
      ),
      actions: (
        <>
          <ActionLink kind="teammate" className="btn btn-rust">
            Find a teammate <span aria-hidden="true">↗</span>
          </ActionLink>
          <ActionLink kind="register" className="btn btn-ghost">
            Register <span aria-hidden="true">↗</span>
          </ActionLink>
        </>
      ),
    },
    {
      key: "novice",
      board: "AM I A NOVICE?",
      chip: "Novice?",
      title: (
        <>
          Are you a <em>novice?</em>
        </>
      ),
      status: "info",
      statusText: "Both must be true",
      poster: "/assets/novice-criteria-poster.png",
      posterAlt: `EIPW 2.0 novice criteria: ${breaks} or fewer open speaker breaks and no major breaks`,
      body: (
        <ul className="g-check">
          <li>
            <b>≤{breaks}</b>
            <span>open speaker breaks (less than, or equal to {breaks})</span>
          </li>
          <li>
            <b>0</b>
            <span>{major.replace(/^No m/, "M")}</span>
          </li>
        </ul>
      ),
      actions: (
        <ActionLink kind="register" className="btn btn-rust">
          Register for Novice <span aria-hidden="true">↗</span>
        </ActionLink>
      ),
    },
    {
      key: "iasa",
      board: "JUDGE OR SPEAK SOLO",
      chip: "IA / SA",
      title: (
        <>
          Judge or speak <em>with us.</em>
        </>
      ),
      status: "open",
      statusText: "Applications open",
      poster: "/assets/iasa-poster.jpeg",
      posterAlt: "EIPW 2.0 IA/SA application poster, a Kolkata tram ticket",
      body: (
        <p>
          Join as an independent adjudicator or an independent speaker, and help make EIPW 2.0 an enriching debating
          experience.
        </p>
      ),
      actions: (
        <ActionLink kind="iasa" className="btn btn-rust">
          Apply for IA / SA <span aria-hidden="true">↗</span>
        </ActionLink>
      ),
    },
    {
      key: "crew",
      board: "RUN THE SHOW",
      chip: "Equity & Tab",
      title: (
        <>
          Equity &amp; <em>Tab teams.</em>
        </>
      ),
      status: teamClosed ? "closed" : "open",
      statusText: teamClosed ? "Closed" : `Open till ${siteConfig.teamDeadline.split(",")[0]}`,
      poster: "/assets/equity-tab-poster.jpg",
      posterAlt: "EIPW 2.0 Equity and Tab team applications poster",
      body: teamClosed ? (
        <p>
          Applications closed on {siteConfig.teamDeadline}. Thank you to everyone who applied! Still keen to help?
          Reach out to the convenors.
        </p>
      ) : (
        <p>
          Be part of the team behind smooth tournament operations and a safe, inclusive space for everyone. Deadline:{" "}
          {siteConfig.teamDeadline}.
        </p>
      ),
      actions: teamClosed ? (
        <a className="btn btn-ghost" href="#contact">
          Contact convenors <span aria-hidden="true">→</span>
        </a>
      ) : (
        <>
          <ActionLink kind="equity" className="btn btn-rust">
            Equity team <span aria-hidden="true">↗</span>
          </ActionLink>
          <ActionLink kind="tab" className="btn btn-rust">
            Tab team <span aria-hidden="true">↗</span>
          </ActionLink>
        </>
      ),
    },
  ];

  // Follow whichever card is centred in the swipe track.
  // Active card = the one nearest the track's centre, except at the two ends, where it's the first/last card.
  // (On wide screens two cards fit side by side, so "centre" alone would wrongly pick B on load.)
  useEffect(() => {
    const root = track.current;
    if (!root) return;
    let raf = 0;
    const pick = () => {
      raf = 0;
      const cards = Array.from(root.children) as HTMLElement[];
      const max = root.scrollWidth - root.clientWidth;
      let i: number;
      if (root.scrollLeft <= 8) i = 0;
      else if (root.scrollLeft >= max - 8) i = cards.length - 1;
      else {
        const mid = root.scrollLeft + root.clientWidth / 2;
        i = cards.reduce(
          (best, c, k) =>
            Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) <
            Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - mid)
              ? k
              : best,
          0,
        );
      }
      // While a tab/arrow tap is scrolling us somewhere, don't flicker through the cards in between.
      if (target.current !== null) {
        if (i !== target.current) return;
        target.current = null;
      }
      setActive(i);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      root.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Deep links like /#room-novice jump straight to that card.
  useEffect(() => {
    const fromHash = () => {
      const i = rooms.findIndex((g) => `#room-${g.key}` === window.location.hash);
      if (i >= 0) {
        document.getElementById("join")?.scrollIntoView({ behavior: "smooth", block: "start" });
        go(i, "instant");
      }
    };
    // Partner (A) is the default: start at the left edge unless a #room-… link asked for another card.
    if (!rooms.some((g) => `#room-${g.key}` === window.location.hash) && track.current) track.current.scrollLeft = 0;
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function go(i: number, behavior: ScrollBehavior = "smooth") {
    const root = track.current;
    const card = root?.children[i] as HTMLElement | undefined;
    if (!root || !card) return;
    const max = root.scrollWidth - root.clientWidth;
    const left = i === 0 ? 0 : i === root.children.length - 1 ? max : card.offsetLeft - (root.clientWidth - card.clientWidth) / 2;
    target.current = i;
    window.setTimeout(() => {
      if (target.current === i) target.current = null; // safety: never stay locked
    }, 900);
    root.scrollTo({ left, behavior });
    setActive(i);
  }

  return (
    <div className="rooms" id="join">
      <div className="g-head">
        <p className="eyebrow">Find your way in</p>
        <h3 className="sub">
          Pick your <em>room.</em>
        </h3>
      </div>

      <div className="g-board" aria-hidden="false">
        <div className="g-board-top">
          <span>
            Room <b>{letter(active)}</b>
          </span>
          <span className="g-blink">● Now in session</span>
          <span>
            {active + 1}/{rooms.length}
          </span>
        </div>
        <SplitFlap text={rooms[active].board} className="g-flap" />
      </div>

      <div className="g-tabs" role="tablist" aria-label="Ways to join EIPW 2.0">
        {rooms.map((g, i) => (
          <button
            key={g.key}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls={`room-${g.key}`}
            className={`g-tab${active === i ? " on" : ""}`}
            onClick={() => go(i)}
          >
            <b>{letter(i)}</b>
            {g.chip}
          </button>
        ))}
      </div>

      <div className="g-track" ref={track}>
        {rooms.map((g, i) => (
          <article
            key={g.key}
            id={`room-${g.key}`}
            role="tabpanel"
            data-i={i}
            className={`room g-${g.key}${active === i ? " on" : ""}`}
            aria-label={g.chip}
          >
            <div className="g-stub">
              <span className="g-letter" aria-hidden="true">
                {letter(i)}
              </span>
              <button
                type="button"
                className="g-poster"
                aria-label={`View the ${g.chip} poster full size`}
                onClick={() => openLightbox(g.poster, g.posterAlt)}
              >
                <Image src={g.poster} alt={g.posterAlt} width={400} height={400} sizes="(max-width: 640px) 120px, 180px" />
              </button>
              <span className="g-tap">Tap poster</span>
            </div>
            <div className="g-body">
              <span className={`g-status s-${g.status}`}>
                <i aria-hidden="true" /> {g.statusText}
              </span>
              <h4>{g.title}</h4>
              {g.body}
              <div className="g-acts">{g.actions}</div>
            </div>
          </article>
        ))}
      </div>

      <div className="g-nav">
        <button type="button" className="g-arrow" aria-label="Previous room" disabled={active === 0} onClick={() => go(active - 1)}>
          ←
        </button>
        <div className="g-dots" aria-hidden="true">
          {rooms.map((g, i) => (
            <i key={g.key} className={active === i ? "on" : ""} />
          ))}
        </div>
        <button
          type="button"
          className="g-arrow"
          aria-label="Next room"
          disabled={active === rooms.length - 1}
          onClick={() => go(active + 1)}
        >
          →
        </button>
      </div>
    </div>
  );
}
