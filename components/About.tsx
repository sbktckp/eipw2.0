import Koala from "./Koala";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap two-col">
        <Reveal>
          <p className="eyebrow">01 / About</p>
          <h2>
            A tradition we <em>come together</em> to keep alive.
          </h2>
        </Reveal>
        <Reveal className="about-copy" delay={120}>
          <p className="lead">
            EIPW 2.0 is here, carrying forward a legacy built by East India’s debating community. More than a
            tournament, it’s a tradition we come together to keep alive.
          </p>
          <p>
            East India Pre-Worlds is organised by <strong>Kronicle</strong>, the Official Debating Society of KIIT
            University, Bhubaneswar, bringing together voices, perspectives, and a shared love for the art of debate. We
            promise you two days of incredible debates, wonderful people, and memories that are nothing short of{" "}
            <em>koalaty</em> <Koala />.
          </p>
          <div className="tags">
            <span>Open</span>
            <span>Novice</span>
            <span>Schools</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
