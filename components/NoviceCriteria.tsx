import Image from "next/image";
import { siteConfig } from "@/lib/config";
import LightboxButton from "./LightboxButton";
import Reveal from "./Reveal";

const ALT = `EIPW 2.0 novice criteria: ${siteConfig.novice.breaks} or fewer open speaker breaks, and ${siteConfig.novice.major.toLowerCase()}`;

export default function NoviceCriteria() {
  const { breaks, major } = siteConfig.novice;
  return (
    <Reveal className="iasa flip novice">
      <div className="iasa-poster">
        <LightboxButton
          className="iasa-frame"
          src="/assets/novice-criteria-poster.png"
          alt={ALT}
          label="View the Novice Criteria poster full size"
        >
          <Image
            src="/assets/novice-criteria-poster.png"
            alt={ALT}
            width={1080}
            height={1080}
            sizes="(max-width: 640px) 80vw, 380px"
          />
        </LightboxButton>
      </div>
      <div className="iasa-copy">
        <span className="iasa-badge">
          <i aria-hidden="true" /> Novice division
        </span>
        <h3>
          Are you a <em>novice?</em>
        </h3>
        <p>You can compete in the Novice division if both of these are true:</p>
        <ul className="nv-list">
          <li>
            <b>≤ {breaks}</b>
            <span>Open speaker breaks — less than, or equal to {breaks}.</span>
          </li>
          <li>
            <b>0</b>
            <span>{major}.</span>
          </li>
        </ul>
      </div>
    </Reveal>
  );
}
