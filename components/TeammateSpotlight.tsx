import Image from "next/image";
import ActionLink from "./ActionLink";
import LightboxButton from "./LightboxButton";
import Reveal from "./Reveal";

const ALT = "EIPW 2.0 Teammate Finder Form, 5th–6th December 2026";

export default function TeammateSpotlight() {
  return (
    <Reveal className="iasa">
      <div className="iasa-poster">
        <LightboxButton
          className="iasa-frame"
          src="/assets/teammate-finder-poster.jpg"
          alt={ALT}
          label="View the Teammate Finder poster full size"
        >
          <Image
            src="/assets/teammate-finder-poster.jpg"
            alt={ALT}
            width={1000}
            height={1000}
            sizes="(max-width: 640px) 80vw, 380px"
          />
        </LightboxButton>
      </div>
      <div className="iasa-copy">
        <span className="iasa-badge">
          <i aria-hidden="true" /> Form open
        </span>
        <h3>
          No partner? <em>We&rsquo;ll find one.</em>
        </h3>
        <p>
          The Teammate Finder Form connects debaters looking for a partner, so no one misses EIPW 2.0 for lack of a
          teammate. Fill it out and we&rsquo;ll pair you up with a fellow debater.
        </p>
        <p className="tf-note">
          <strong>Note:</strong> use the Teammate Finder Form to find and confirm your partner <em>before</em>{" "}
          registering.
        </p>
        <div className="team-btns">
          <ActionLink kind="teammate" className="btn btn-rust">
            Find a teammate <span aria-hidden="true">↗</span>
          </ActionLink>
          <ActionLink kind="register" className="btn btn-ghost">
            Then register <span aria-hidden="true">↗</span>
          </ActionLink>
        </div>
      </div>
    </Reveal>
  );
}
