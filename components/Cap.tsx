import Image from "next/image";
import { siteConfig } from "@/lib/config";
import CapToggle from "./CapToggle";
import LightboxButton from "./LightboxButton";
import Reveal from "./Reveal";
import Wheel from "./Wheel";

export default function Cap() {
  return (
    <section className="section cap" id="cap">
      <span className="cap-bgword" aria-hidden="true">
        CAP
      </span>
      <Wheel className="cap-wheel" />
      <div className="wrap">
        <div className="cap-head">
          <Reveal>
            <p className="eyebrow light">03 / The panel</p>
            <h2>
              Chief <em>Adjudicators.</em>
            </h2>
          </Reveal>
          <Reveal as="p" className="cap-intro" delay={100}>
            The minds who will shape the motions, the standards and the finals
            of EIPW 2.0.
          </Reveal>
        </div>

        <Reveal>
          <CapToggle
            src={siteConfig.capPanel}
            alt={`EIPW 2.0 Chief Adjudicator Panel: ${siteConfig.caps.map((c) => c.first).join(", ")}`}
          >
            {siteConfig.caps.map((cap) => {
              if (cap.tba || !cap.poster) {
                return (
                  <Reveal as="article" className="cap-mystery" key={cap.label}>
                    <Wheel className="m-wheel" />
                    <div className="m-q" aria-hidden="true">
                      ?
                    </div>
                    <div className="m-copy">
                      <span className="cap-chip">{cap.label}</span>
                      <h3>
                        To be <em>revealed.</em>
                      </h3>
                      <p>
                        Another name joins the panel soon. Keep an eye on this
                        space.
                      </p>
                    </div>
                    <span className="m-soon">Revealing soon</span>
                  </Reveal>
                );
              }
              const full = `${cap.first ?? ""} ${cap.last ?? ""}`.trim();
              return (
                <Reveal as="article" className="cap-feature" key={cap.label}>
                  <div className="cap-poster">
                    <LightboxButton
                      className="cap-frame"
                      src={cap.poster}
                      alt={`${full} — ${cap.label}, EIPW 2.0 poster`}
                      label={`View ${full} poster full size`}
                    >
                      <Image
                        src={cap.poster}
                        alt={`${full} — ${cap.label}, EIPW 2.0 poster`}
                        width={1080}
                        height={1080}
                        sizes="(max-width: 900px) 80vw, 440px"
                      />
                    </LightboxButton>
                    <span className="cap-zoom">Tap poster to enlarge</span>
                  </div>
                  <div className="cap-info">
                    <span className="cap-chip">{cap.label}</span>
                    <h3 className="cap-name">
                      <span
                        className="n1"
                        style={
                          {
                            "--len": Math.max(5, cap.first?.length ?? 5),
                          } as React.CSSProperties
                        }
                      >
                        {cap.first}
                      </span>
                      {cap.last && <span className="n2">{cap.last}</span>}
                    </h3>
                    <p className="cap-role">
                      Chief Adjudicator Panel · EIPW 2.0
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </CapToggle>
        </Reveal>
      </div>
    </section>
  );
}
