import type { CSSProperties } from "react";
import Image from "next/image";
import ActionLink from "./ActionLink";
import Countdown from "./Countdown";
import LightboxButton from "./LightboxButton";
import Reveal from "./Reveal";
import ScheduleButton from "./ScheduleButton";
import Wheel from "./Wheel";

const Bird = ({ className }: { className: string }) => (
  <svg viewBox="0 0 40 16" className={`bird ${className}`}>
    <path d="M0 8Q10 0 20 8Q30 0 40 8Q30 4 20 12Q10 4 0 8Z" fill="currentColor" />
  </svg>
);

export default function Hero() {
  return (
    <section className="hero">
      <div className="sky-wheel" aria-hidden="true">
        <Wheel />
      </div>
      <div className="birds" aria-hidden="true">
        <Bird className="b1" />
        <Bird className="b2" />
        <Bird className="b3" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <Reveal as="p" className="kicker">
            Kronicle, KIIT presents
          </Reveal>
          <Reveal className="live-pill" delay={30}>
            <span className="live-dot" aria-hidden="true" />
            Registrations &amp; IA/SA applications are open
          </Reveal>
          <Reveal as="h1" className="hero-title" delay={60}>
            <span className="h-big" aria-label="EIPW">
              {"EIPW".split("").map((c, i) => (
                <span key={i} className="ltr" aria-hidden="true" style={{ "--i": i } as CSSProperties}>
                  {c}
                </span>
              ))}
            </span>
            <span className="h-num">2.0</span>
            <span className="h-sub">East India Pre-Worlds</span>
          </Reveal>
          <Reveal as="p" className="hero-tag" delay={120}>
            From the East, to the world.
          </Reveal>
          <Reveal as="div" delay={180}>
            <ul className="chips">
              <li>5th – 6th Dec 2026</li>
              <li>British Parliamentary</li>
              <li>Online · Zoom &amp; Discord</li>
            </ul>
          </Reveal>

          <Reveal className="cta-row" delay={240}>
            <ActionLink kind="register" className="btn btn-rust">
              Reg <span aria-hidden="true">↗</span>
            </ActionLink>
            <ActionLink kind="iasa" className="btn btn-amber">
              IA / SA <span aria-hidden="true">↗</span>
            </ActionLink>
            <ScheduleButton className="btn btn-ghost">Schedule</ScheduleButton>
          </Reveal>

          <Reveal className="cd-wrap" delay={300}>
            <p className="cd-label">Debating begins in</p>
            <Countdown />
          </Reveal>
        </div>

        <Reveal className="hero-poster" delay={200}>
          <LightboxButton
            className="poster-frame"
            src="/assets/eipw-poster.jpeg"
            alt="EIPW 2.0 poster: registrations open, 5th–6th December 2026"
            label="View the EIPW 2.0 poster full size"
          >
            <Image
              src="/assets/eipw-poster.jpeg"
              alt="EIPW 2.0 poster: registrations open, 5th–6th December 2026"
              width={1000}
              height={1000}
              sizes="(max-width: 640px) 78vw, 420px"
              priority
            />
          </LightboxButton>
          <span className="poster-note">Tap to enlarge</span>
        </Reveal>
      </div>

      <div className="skyline" aria-hidden="true">
        <div className="sun" />
        <svg className="bridge" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice">
          <defs>
            <pattern id="lattice" width="30" height="60" patternUnits="userSpaceOnUse">
              <path d="M0 0L15 60L30 0M0 60L15 0L30 60" fill="none" stroke="currentColor" strokeWidth="2.4" />
            </pattern>
          </defs>
          <g color="#575761" fill="currentColor">
            <path
              d="M120 150 Q250 40 420 62 L600 80 L780 62 Q950 40 1080 150 L1080 160 L120 160Z"
              fill="url(#lattice)"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path d="M120 150 Q250 40 420 62 L600 80 L780 62 Q950 40 1080 150" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="60" y="150" width="1080" height="14" />
            <rect x="100" y="150" width="34" height="70" />
            <rect x="1066" y="150" width="34" height="70" />
          </g>
        </svg>
        <div className="river" />
        <svg className="boat" viewBox="0 0 80 44">
          <path d="M2 32 Q40 44 78 32 L70 37 Q40 43 10 37Z" fill="currentColor" />
          <circle cx="40" cy="11" r="3.6" fill="currentColor" />
          <path d="M40 15V30M40 19L32 26M40 19L47 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M52 6L30 42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
