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
          <p className="ct-sub">Our convenors are a WhatsApp message away. Tap to reach them instantly.</p>
        </Reveal>

        <div className="ct-grid">
          {siteConfig.contacts.map((p, i) => (
            <Reveal key={p.phone} delay={i * 70}>
              <ContactCard person={p} lead={i === 0} />
            </Reveal>
          ))}
        </div>

        <Reveal className="ct-social">
          <div className="ig-copy">
            <b>Follow the journey</b>
            <span>Announcements, CAP reveals and the schedule drop first on our socials.</span>
          </div>
          <div className="soc-row">
            <a className="soc soc-ig" href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Kronicle on Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
              </svg>
              <span>Instagram</span>
            </a>
            <a className="soc soc-fb" href={siteConfig.links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Kronicle on Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span>Facebook</span>
            </a>
            <a className="soc soc-yt" href={siteConfig.links.youtube} target="_blank" rel="noopener noreferrer" aria-label="Kronicle on YouTube">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>YouTube</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
