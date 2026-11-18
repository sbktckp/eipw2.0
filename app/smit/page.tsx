import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Fx from "./Fx";
import "./smit.css";

const NAME = "Smit Bharat Patil";
const URL_PATH = "/smit";
const TITLE = "Smit Bharat Patil | Founder of Examlytics, Developer & Builder of EIPW 2.0";
const DESC =
  "Smit Bharat Patil is an engineer, developer and entrepreneur, Founder & CEO of Examlytics, who built the East India Pre-Worlds (EIPW 2.0) website for Kronicle, the debating society of KIIT University, Bhubaneswar.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "Smit Bharat Patil",
    "Smit Patil",
    "Smit Patil developer",
    "Examlytics founder",
    "Smit Patil Examlytics",
    "sbktckp",
    "Smit Patil KIIT",
    "EIPW 2.0 website",
    "East India Pre-Worlds website developer",
    "Kronicle KIIT website",
    "Next.js developer India",
  ],
  authors: [{ name: NAME, url: "https://smit.website" }],
  creator: NAME,
  alternates: { canonical: URL_PATH },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: { type: "profile", url: URL_PATH, title: TITLE, description: DESC, siteName: "EIPW 2.0", firstName: "Smit", lastName: "Patil", images: [{ url: "/assets/smit.jpg", width: 900, height: 1100, alt: "Smit Bharat Patil" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/assets/smit.jpg"] },
};

const sameAs = [
  "https://smit.website",
  "https://examlytics.in/smit",
  "https://github.com/sbktckp",
  "https://www.linkedin.com/in/sbktckp",
  "https://x.com/sbktckp",
  "https://www.instagram.com/sbktckp",
  "https://www.threads.com/@sbktckp",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://eipw.online/smit#page",
      url: "https://eipw.online/smit",
      name: TITLE,
      description: DESC,
      inLanguage: "en",
      mainEntity: { "@id": "https://eipw.online/smit#person" },
      isPartOf: { "@type": "WebSite", name: "EIPW 2.0", url: "https://eipw.online" },
    },
    {
      "@type": "Person",
      "@id": "https://eipw.online/smit#person",
      name: NAME,
      givenName: "Smit",
      image: "https://eipw.online/assets/smit.jpg",
      familyName: "Patil",
      url: "https://eipw.online/smit",
      jobTitle: "Founder & CEO, Examlytics",
      description: "Engineer, developer and entrepreneur based in India. Founder & CEO of Examlytics, an AI-powered exam-prep platform.",
      worksFor: { "@type": "Organization", name: "Examlytics", url: "https://examlytics.in" },
      alumniOf: [{ "@type": "CollegeOrUniversity", name: "IIT Madras" }],
      knowsAbout: ["Web development", "Next.js", "React", "TypeScript", "Three.js", "Supabase", "Postgres", "Python", "Digital marketing"],
      affiliation: { "@type": "CollegeOrUniversity", name: "KIIT University" },
      sameAs,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "EIPW 2.0", item: "https://eipw.online" },
        { "@type": "ListItem", position: 2, name: NAME, item: "https://eipw.online/smit" },
      ],
    },
  ],
};

const marquee = ["Examlytics", "Verve Run Club", "EIPW 2.0", "Kronicle DebSoc", "Kamakshi & HeForShe", "NEXelite Media", "Clipency", "Narva", "Ekam Finance", "Infiltrix"];

const projects = [
  { t: "Examlytics", d: "Computer-based testing platform for NEET, JEE, CUET, GATE and UPSC CSE, with AI-generated retests, institute dashboards and offline-first design.", tag: "Live · Flagship", href: "https://examlytics.in", big: true },
  { t: "Verve Run Club", d: "Website, ticketing and live results for a Bhubaneswar running club.", tag: "Live", href: "https://ververun.club" },
  { t: "EIPW 2.0", d: "The website you came from: schedule, prize pool, registration and applications for an online BPD tournament.", tag: "Live", href: "/" },
  { t: "Kamakshi & HeForShe", d: "Protest-zine website for a KIIT gender-equality society.", tag: "In development" },
  { t: "Clipency", d: "Campaign platform connecting brands with content clippers.", tag: "Built" },
  { t: "Narva", d: "Digital storefront for a doctor-led sleep wellness brand.", tag: "Built" },
  { t: "Ekam Finance", d: "Personal finance platform.", tag: "Built" },
  { t: "NEXelite Media", d: "Agency website.", tag: "Built" },
];

const now = [
  ["Founder & CEO", "Examlytics"],
  ["Director of Growth & Technology", "Verve Run Club"],
  ["Full Stack Engineer", "NEXelite Media"],
  ["Tech Lead", "Kronicle DebSoc · Kamakshi & HeForShe"],
  ["Information Technology Consultant", "Infiltrix"],
];

const skills = ["Next.js", "React", "Three.js / R3F", "TypeScript", "Tailwind CSS", "Supabase", "Postgres", "Row-Level Security", "Python", ".NET", "Vercel", "Git", "Docker", "Generative AI", "Digital marketing", "Graphic design", "Public speaking"];

export default function SmitPage() {
  return (
    <main className="sx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Fx />
      <div className="sx-aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="sx-wrap">
        <nav className="sx-top" aria-label="Page">
          <span>eipw.online/smit</span>
          <Link href="/">← EIPW 2.0</Link>
        </nav>

        <header className="sx-hero">
          <div className="sx-hero-copy">
            <span className="sx-badge">
              <i /> Made with ♥ · Open to build
            </span>
            <h1>
              <span>Smit Bharat</span>
              <span>Patil</span>
            </h1>
            <p className="sx-type">
              I’m a <b data-type="Founder & CEO|Full Stack Engineer|Tech Lead|Entrepreneur|Builder of EIPW 2.0" />
            </p>
            <p className="sx-lead">
              Engineer, developer and entrepreneur based in India. <strong>Founder &amp; CEO of Examlytics</strong>, an
              AI-powered exam-prep platform, with experience across fintech, agency and creator-economy projects, and
              the builder of the official <strong>East India Pre-Worlds 2.0</strong> website for Kronicle, the Official
              Debating Society of KIIT University, Bhubaneswar.
            </p>
            <div className="sx-cta">
              <a className="sx-btn p" href="https://examlytics.in/smit" target="_blank" rel="noopener">
                See my full profile ↗
              </a>
              <a className="sx-btn g" href="https://www.linkedin.com/in/sbktckp" target="_blank" rel="me noopener">
                LinkedIn
              </a>
              <a className="sx-btn g" href="https://github.com/sbktckp" target="_blank" rel="me noopener">
                GitHub
              </a>
            </div>
          </div>

          <figure className="sx-photo" data-tilt>
            <div className="sx-ring" aria-hidden="true" />
            <Image src="/assets/smit.jpg" alt="Smit Bharat Patil speaking at the KIIT International Model United Nations" width={900} height={1100} priority sizes="(max-width: 860px) 80vw, 420px" />
            <figcaption>Smit Bharat Patil · KIIT MUN 2025</figcaption>
            <span className="sx-float f1">Next.js</span>
            <span className="sx-float f2">Examlytics</span>
            <span className="sx-float f3">EIPW 2.0</span>
          </figure>
        </header>
      </div>

      <div className="sx-marq" aria-hidden="true">
        <div>
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      <div className="sx-wrap">
        <section className="sx-stats sx-rv" aria-label="At a glance">
          <div className="sx-stat"><b data-to="9">9</b><span>Projects shipped</span></div>
          <div className="sx-stat"><b data-to="7">7</b><span>Active roles</span></div>
          <div className="sx-stat"><b data-to="2">2</b><span>Degrees in progress</span></div>
          <div className="sx-stat"><b data-to="2028">2028</b><span>Graduating</span></div>
        </section>

        <section className="sx-sec sx-rv" aria-labelledby="work-smit">
          <h2 id="work-smit">Featured <em>work</em></h2>
          <p className="sx-sub">Things I’ve built and shipped.</p>
          <ul className="sx-grid">
            {projects.map((p) => {
              const inner = (
                <>
                  <span className={`sx-tag ${p.tag.startsWith("Live") ? "" : "dev"}`}>{p.tag}</span>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                  {p.href && <span className="sx-go">Visit ↗</span>}
                </>
              );
              return (
                <li key={p.t} className={p.big ? "sx-big sx-card" : "sx-card"} data-tilt>
                  {p.href ? (
                    <a className="sx-cardlink" href={p.href} {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                      {inner}
                    </a>
                  ) : (
                    <div className="sx-cardlink">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section className="sx-sec sx-rv" aria-labelledby="now-smit">
          <h2 id="now-smit">What I’m <em>doing</em></h2>
          <p className="sx-sub">Current roles.</p>
          <ul className="sx-tl">
            {now.map(([r, o]) => (
              <li key={r}>
                <b>{r}</b>
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="sx-sec sx-rv" aria-labelledby="skills-smit">
          <h2 id="skills-smit">Tech <em>stack</em></h2>
          <p className="sx-sub">Tools I reach for.</p>
          <ul className="sx-chips">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="sx-sec sx-rv" aria-labelledby="edu-smit">
          <h2 id="edu-smit"><em>Education</em></h2>
          <p className="sx-sub">Studying both at once, 2024 – 2028.</p>
          <ul className="sx-tl">
            <li><b>B.Tech, Computer Science &amp; Engineering</b><span>Kalinga Institute of Industrial Technology (KIIT), Bhubaneswar</span></li>
            <li><b>BS in Data Science &amp; Applications</b><span>IIT Madras</span></li>
          </ul>
        </section>

        <section className="sx-sec sx-rv" aria-labelledby="links-smit">
          <h2 id="links-smit">Find me <em>elsewhere</em></h2>
          <p className="sx-sub">&nbsp;</p>
          <ul className="sx-soc">
            {sameAs.map((u) => (
              <li key={u}>
                <a href={u} rel="me noopener" target="_blank">
                  <span>{u.replace("https://", "").replace("www.", "")}</span>
                  <i aria-hidden="true">↗</i>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="sx-foot">
          <p>
            Made with <b>♥</b> by Smit Bharat Patil · <Link href="/">Back to EIPW 2.0</Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
