import { digits, HOME, siteConfig } from "@/lib/config";
import ActionLink from "./ActionLink";
import BackToTop from "./BackToTop";
import ScheduleButton from "./ScheduleButton";
import Wheel from "./Wheel";

const explore = [
  ["About", `${HOME}#about`],
  ["Details", `${HOME}#details`],
  ["Ways in", `${HOME}#join`],
  ["Novice criteria", `${HOME}#room-novice`],
  ["Chief Adjudicators", `${HOME}#cap`],
  ["FAQ", `${HOME}#faq`],
  ["Contact", `${HOME}#contact`],
] as const;

export default function Footer() {
  const lead = siteConfig.contacts[0];
  const leadDigits = digits(lead.phone);

  return (
    <footer className="footer">
      <div className="foot-sky" aria-hidden="true">
        <div className="foot-sun" />
        <svg className="foot-bridge" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <defs>
            <pattern id="flat" width="26" height="50" patternUnits="userSpaceOnUse">
              <path d="M0 0L13 50L26 0M0 50L13 0L26 50" fill="none" stroke="#2f2f37" strokeWidth="2" />
            </pattern>
          </defs>
          <path d="M0 100V78h110Q260 8 430 26L600 38 770 26Q940 8 1090 78H1200V100Z" fill="url(#flat)" />
          <path d="M110 78Q260 8 430 26L600 38 770 26Q940 8 1090 78" fill="none" stroke="#2f2f37" strokeWidth="5" />
          <rect x="0" y="78" width="1200" height="22" fill="#2f2f37" />
        </svg>
      </div>

      <div className="foot-clip" aria-hidden="true">
        <span className="foot-bgword">EIPW</span>
      </div>

      <div className="wrap foot-in">
        <div className="foot-main">
          <div className="foot-mark">
            <Wheel className="foot-wheel" />
            <p className="foot-word">
              EIPW <b>2.0</b>
            </p>
            <p className="foot-tag">From the East, to the world.</p>
            <p className="foot-host">
              Organised by <b>Kronicle</b>, the Official Debating Society of KIIT University, Bhubaneswar ·{" "}
              <em>per virtutem veritas</em>
            </p>
          </div>

          <div className="foot-cols">
            <nav className="foot-col" aria-label="Explore">
              <h4>Explore</h4>
              <ul>
                {explore.map(([label, href]) => (
                  <li key={href}>
                    <a className="foot-link" href={href}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="foot-col">
              <h4>Join in</h4>
              <ul>
                <li>
                  <ActionLink kind="register" className="foot-link">
                    Register <i aria-hidden="true">↗</i>
                  </ActionLink>
                </li>
                <li>
                  <ActionLink kind="teammate" className="foot-link">
                    Find a teammate <i aria-hidden="true">↗</i>
                  </ActionLink>
                </li>
                <li>
                  <ActionLink kind="iasa" className="foot-link">
                    IA / SA <i aria-hidden="true">↗</i>
                  </ActionLink>
                </li>
                <li>
                  <ScheduleButton className="foot-link">
                    Schedule <i aria-hidden="true">→</i>
                  </ScheduleButton>
                </li>
              </ul>
            </div>

            <div className="foot-col">
              <h4>Reach us</h4>
              <ul>
                <li>
                  <a className="foot-link" href={`https://wa.me/${leadDigits}`} target="_blank" rel="noopener noreferrer">
                    WhatsApp <i aria-hidden="true">↗</i>
                  </a>
                </li>
                <li>
                  <a className="foot-link" href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer">
                    {siteConfig.instagramHandle} <i aria-hidden="true">↗</i>
                  </a>
                </li>
                <li>
                  <a className="foot-link" href={siteConfig.links.facebook} target="_blank" rel="noopener noreferrer">
                    Facebook <i aria-hidden="true">↗</i>
                  </a>
                </li>
                <li>
                  <a className="foot-link" href={siteConfig.links.youtube} target="_blank" rel="noopener noreferrer">
                    YouTube <i aria-hidden="true">↗</i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <ul className="foot-chips">
          <li>5th – 6th Dec 2026</li>
          <li>British Parliamentary</li>
          <li>Online · Zoom &amp; Discord</li>
          <li>Open · Novice · Schools</li>
          <li>Prize pool {siteConfig.prizePool}</li>
          <li>N = N − 2</li>
        </ul>

        <div className="foot-bottom">
          <div>
            <p>© 2026 East India Pre-Worlds · Kronicle, KIIT</p>
            <p className="foot-credit">
              Made with <span aria-label="love">♥</span> by{" "}
              <a href={`${HOME}/smit`} className="foot-link">
                Smit Bharat Patil
              </a>
            </p>
          </div>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
