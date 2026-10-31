import Image from "next/image";
import ActionLink from "./ActionLink";
import LightboxButton from "./LightboxButton";
import Reveal from "./Reveal";

export default function IasaSpotlight() {
  return (
    <Reveal className="iasa">
      <div className="iasa-poster">
        <LightboxButton
          className="iasa-frame"
          src="/assets/iasa-poster.jpeg"
          alt="EIPW 2.0 IA/SA application open — a Kolkata tram ticket reserved for 5th–6th December"
          label="View the IA/SA poster full size"
        >
          <Image
            src="/assets/iasa-poster.jpeg"
            alt="EIPW 2.0 IA/SA application open — a Kolkata tram ticket reserved for 5th–6th December"
            width={1000}
            height={1000}
            sizes="(max-width: 640px) 80vw, 380px"
          />
        </LightboxButton>
      </div>
      <div className="iasa-copy">
        <span className="iasa-badge">
          <i aria-hidden="true" /> Applications open
        </span>
        <h3>
          Judge or speak <em>with us.</em>
        </h3>
        <p>
          We’re inviting adjudicators from across the debating circuit to be part of EIPW 2.0 and help make it an
          enriching debating experience. Apply as an independent adjudicator or speaker — your ticket is waiting.
        </p>
        <ActionLink kind="iasa" className="btn btn-rust">
          Apply for IA / SA <span aria-hidden="true">↗</span>
        </ActionLink>
      </div>
    </Reveal>
  );
}
