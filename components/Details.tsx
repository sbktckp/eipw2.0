import type { CSSProperties } from "react";
import Image from "next/image";
import LightboxButton from "./LightboxButton";
import { siteConfig } from "@/lib/config";
import ActionLink from "./ActionLink";
import CountUp from "./CountUp";
import IasaSpotlight from "./IasaSpotlight";
import NoviceCriteria from "./NoviceCriteria";
import Reveal from "./Reveal";
import ScheduleButton from "./ScheduleButton";
import TeammateSpotlight from "./TeammateSpotlight";
import Wheel from "./Wheel";

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

export default function Details() {
  return (
    <section className="section details" id="details">
      <div className="wrap">
        <div className="det-head">
          <Reveal>
            <p className="eyebrow">02 / Tournament details</p>
            <h2>
              Everything you need <em>to know.</em>
            </h2>
          </Reveal>
          <Reveal as="p" className="det-intro" delay={100}>
            Two days. One format. Debaters from across the East and beyond, in a single online arena.
          </Reveal>
        </div>

        <div className="bento">
          <Reveal as="article" className="tile t-dates">
            <Wheel className="t-wheel" />
            <span className="t-label">
              <Icon>
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M3 10h18M8 3v4M16 3v4" />
              </Icon>
              Dates
            </span>
            <div className="date-pair">
              <div className="day">
                <b>
                  <CountUp to={5} pad />
                </b>
                <span>Sat</span>
              </div>
              <i className="dash" />
              <div className="day">
                <b>
                  <CountUp to={6} pad />
                </b>
                <span>Sun</span>
              </div>
            </div>
            <p className="t-big">
              December <em>2026</em>
            </p>
            <p className="t-small">Two full days of rounds, outrounds and finals.</p>
          </Reveal>

          <Reveal as="article" className="tile t-format" delay={80}>
            <span className="t-label">
              <Icon>
                <rect x="9" y="3" width="6" height="12" rx="3" />
                <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
              </Icon>
              Format
            </span>
            <p className="bpd">BPD</p>
            <p className="t-small">British Parliamentary Debate</p>
          </Reveal>

          <Reveal as="article" className="tile t-adj" delay={160}>
            <span className="t-label">
              <Icon>
                <path d="M12 3v18M7 21h10M5 7h14" />
                <path d="M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z" />
              </Icon>
              Adjudicator policy
            </span>
            <p className="eq">
              N<span>=</span>N<span>−</span>2
            </p>
            <p className="t-small">Our adjudicator rule for EIPW 2.0.</p>
          </Reveal>

          <Reveal as="article" className="tile t-elig" delay={80}>
            <span className="t-label">
              <Icon>
                <path d="M2 9l10-5 10 5-10 5z" />
                <path d="M6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5M22 9v6" />
              </Icon>
              Eligibility
            </span>
            <ul className="tracks">
              {["Open", "Novice", "Schools"].map((name, i) => (
                <li key={name} style={{ "--i": i } as CSSProperties}>
                  <i />
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="article" className="tile t-mode" delay={160}>
            <span className="t-label">
              <Icon>
                <rect x="2" y="5" width="14" height="14" rx="3" />
                <path d="M16 10l6-3v10l-6-3z" />
              </Icon>
              Mode
            </span>
            <p className="t-big">
              Fully <em>online</em>
            </p>
            <div className="plat">
              <span>
                <i className="dot" />
                Zoom
              </span>
              <span>
                <i className="dot d2" />
                Discord
              </span>
            </div>
          </Reveal>

          <Reveal as="article" className="tile t-prize">
            <div className="prize-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6v4H9z" />
              </svg>
            </div>
            <div>
              <span className="t-label light">Prize pool</span>
              <p className="prize">{siteConfig.prizePool}</p>
            </div>
            <p className="prize-note">Prizes across the Open, Novice and Schools divisions.</p>
          </Reveal>
        </div>

        <Reveal className="prizes">
          {siteConfig.prizes.map((p) => (
            <div className="prize-col" key={p.div}>
              <h4>{p.div}</h4>
              <ul>
                {p.items.map(([k, v]) => (
                  <li key={k}>
                    <span>{k}</span>
                    <b>INR {v}</b>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="prize-fx">* {siteConfig.prizeNote}</p>
        </Reveal>

        <Reveal className="fee-head">
          <h3 className="sub">Registration fees</h3>
          <p>Per speaker / judge</p>
        </Reveal>
        <div className="fees">
          <Reveal className="ticket">
            <div className="tk-main">
              <span className="tk-label">Indian participants</span>
              <div className="tk-price">
                <small>INR</small>
                <CountUp to={siteConfig.fees.india.amount} />
              </div>
            </div>
            <div className="tk-stub">
              <span>
                per
                <br />
                speaker
                <br />/ judge
              </span>
            </div>
          </Reveal>
          <Reveal className="ticket ticket-alt" delay={100}>
            <div className="tk-main">
              <span className="tk-label">International participants</span>
              <div className="tk-price">
                <small>USD</small>
                <CountUp to={siteConfig.fees.intl.amount} />
              </div>
            </div>
            <div className="tk-stub">
              <span>
                per
                <br />
                speaker
                <br />/ judge
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal className="waiver">
          <strong>WGSM waiver</strong>
          <span>INR {siteConfig.waiver.team} / team</span>
          <span>INR {siteConfig.waiver.judge} / judge</span>
        </Reveal>

        <NoviceCriteria />

        <TeammateSpotlight />

        <IasaSpotlight />

        <Reveal className="iasa team-apply">
          <div className="iasa-poster">
            <LightboxButton
              className="iasa-frame"
              src="/assets/equity-tab-poster.jpg"
              alt="EIPW 2.0 Equity and Tab team applications open"
              label="View the Equity/Tab poster full size"
            >
              <Image src="/assets/equity-tab-poster.jpg" alt="EIPW 2.0 Equity and Tab team applications open" width={1000} height={1000} sizes="(max-width: 640px) 80vw, 380px" />
            </LightboxButton>
          </div>
          <div className="iasa-copy">
            <span className="iasa-badge">
              <i aria-hidden="true" /> Applications open
            </span>
            <h3>
              Join the <em>Equity &amp; Tab teams.</em>
            </h3>
            <p>
              Be part of the team that makes it all happen — from smooth tournament operations to a safe and inclusive
              space for everyone. Deadline: {siteConfig.teamDeadline}.
            </p>
            <div className="team-btns">
              <ActionLink kind="equity" className="btn btn-rust">
                Equity team <span aria-hidden="true">↗</span>
              </ActionLink>
              <ActionLink kind="tab" className="btn btn-rust">
                Tab team <span aria-hidden="true">↗</span>
              </ActionLink>
            </div>
          </div>
        </Reveal>

        <Reveal className="finale">
          <Wheel className="fin-wheel" />
          <div className="fin-sun" aria-hidden="true" />
          <svg className="fin-bridge" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 120V84h90Q250 12 420 30L600 44 780 30Q950 12 1110 84H1200V120Z" fill="#575761" />
          </svg>

          <div className="fin-top">
            <p className="eyebrow light">Your move</p>
            <h3>
              Ready to <em>debate?</em>
            </h3>
            <p className="fin-sub">Pick your path into EIPW 2.0 — 5th &amp; 6th December, online.</p>
          </div>

          <div className="paths">
            <ActionLink kind="register" className="path p-reg">
              <span className="p-num">01</span>
              <span className="p-title">Register</span>
              <span className="p-desc">Enter as a speaker or judge with your team.</span>
              <span className="p-go">
                Reg <i aria-hidden="true">↗</i>
              </span>
            </ActionLink>
            <ActionLink kind="iasa" className="path p-ia">
              <span className="p-num">02</span>
              <span className="p-title">IA / SA</span>
              <span className="p-desc">Apply as an independent adjudicator or speaker.</span>
              <span className="p-go">
                Apply <i aria-hidden="true">↗</i>
              </span>
            </ActionLink>
            <ScheduleButton className="path p-sch">
              <span className="p-num">03</span>
              <span className="p-title">Schedule</span>
              <span className="p-desc">See how the two days will unfold.</span>
              <span className="p-go">
                View <i aria-hidden="true">→</i>
              </span>
            </ScheduleButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
