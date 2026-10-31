import { siteConfig } from "@/lib/config";
import ContactCard from "./ContactCard";
import Reveal from "./Reveal";
import Wheel from "./Wheel";

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <Wheel className="ct-wheel" />
      <div className="wrap">
        <Reveal className="ct-head">
          <p className="eyebrow light">05 / Contact</p>
          <h2>
            Questions? <em>Talk to us.</em>
          </h2>
          <p className="ct-sub">Our convenors are a call or a WhatsApp away. Tap to reach them instantly.</p>
        </Reveal>

        <div className="ct-grid">
          {siteConfig.contacts.map((p, i) => (
            <Reveal key={p.phone} delay={i * 70}>
              <ContactCard person={p} lead={i === 0} />
            </Reveal>
          ))}
        </div>

        <Reveal className="ct-social">
          <div className="ig-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div className="ig-copy">
            <b>Follow the journey</b>
            <span>
              Announcements, CAP reveals and the schedule drop first on {siteConfig.instagramHandle}.
            </span>
          </div>
          <a className="btn btn-amber" href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer">
            Follow <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
