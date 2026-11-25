import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Wheel from "@/components/Wheel";
import "./smit.css";

const NAME = "Smit Bharat Patil";
const URL_PATH = "/2.0/smit";
const TITLE = "Smit Bharat Patil | Debater (Prime Minister), Kronicle KIIT & Founder of Examlytics";
const DESC =
  "Smit Bharat Patil is a British Parliamentary (BPD) and Asian Parliamentary (APD) debater who mostly speaks Prime Minister, Tech Lead at Kronicle (KIIT's debating society), builder of the EIPW 2.0 website and Founder & CEO of Examlytics.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "Smit Bharat Patil",
    "Smit Patil",
    "Smit Patil debater",
    "Smit Patil Prime Minister BP debate",
    "British Parliamentary debater India",
    "Asian Parliamentary debater India",
    "APD BPD debater",
    "Kronicle KIIT debating society",
    "KIIT debater",
    "EIPW 2.0",
    "East India Pre-Worlds",
    "Examlytics founder",
    "sbktckp",
  ],
  authors: [{ name: NAME, url: "https://smit.website" }],
  creator: NAME,
  alternates: { canonical: URL_PATH, languages: { "en-IN": URL_PATH, "x-default": URL_PATH } },
  category: "profile",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: URL_PATH,
    title: TITLE,
    description: DESC,
    siteName: "EIPW 2.0",
    firstName: "Smit",
    lastName: "Patil",
    images: [{ url: "/assets/smit-portrait.jpg", width: 700, height: 700, alt: "Smit Bharat Patil" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/assets/smit-portrait.jpg"] },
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

const faqs = [
  {
    q: "Who is Smit Bharat Patil?",
    a: "Smit Bharat Patil is a debater and developer from India. He debates in Asian Parliamentary (APD) and British Parliamentary (BPD), mostly speaking Prime Minister. He is Tech Lead at Kronicle, the Official Debating Society of KIIT University, Bhubaneswar, and Founder & CEO of Examlytics.",
  },
  {
    q: "What does Smit Bharat Patil debate?",
    a: "He debates in both Asian Parliamentary (APD) and British Parliamentary (BPD) formats. In APD he mostly speaks 1st Proposition (Prime Minister), and in BPD he mostly speaks Opening Government (Prime Minister).",
  },
  {
    q: "Who built the EIPW 2.0 website?",
    a: "Smit Bharat Patil, Tech Lead at Kronicle DebSoc, built the East India Pre-Worlds 2.0 website. EIPW 2.0 is an online British Parliamentary tournament held on 5th and 6th December 2026, organised by Kronicle at KIIT University.",
  },
  {
    q: "What is Examlytics?",
    a: "Examlytics is an AI-powered exam-prep platform and computer-based testing platform for exams such as NEET, JEE, CUET, GATE and UPSC CSE. Smit Bharat Patil is its Founder & CEO.",
  },
  {
    q: "Where does Smit Bharat Patil study?",
    a: "He is pursuing a B.Tech in Computer Science & Engineering at KIIT University, Bhubaneswar, and a BS in Data Science & Applications at IIT Madras, both from 2024 to 2028.",
  },
  {
    q: "How can I get in touch with Smit Bharat Patil?",
    a: "Through his website smit.website, or on LinkedIn, GitHub, X, Instagram and Threads under the handle sbktckp.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": "https://eipw.online/2.0/smit#page",
      url: "https://eipw.online/2.0/smit",
      name: TITLE,
      description: DESC,
      inLanguage: "en-IN",
      dateModified: "2026-11-18",
      about: { "@id": "https://eipw.online/2.0/smit#person" },
      primaryImageOfPage: { "@type": "ImageObject", url: "https://eipw.online/assets/smit-portrait.jpg", width: 700, height: 700 },
      mainEntity: { "@id": "https://eipw.online/2.0/smit#person" },
      isPartOf: { "@type": "WebSite", name: "EIPW 2.0", url: "https://eipw.online/2.0" },
    },
    {
      "@type": "Person",
      "@id": "https://eipw.online/2.0/smit#person",
      name: NAME,
      givenName: "Smit",
      familyName: "Patil",
      image: "https://eipw.online/assets/smit-portrait.jpg",
      url: "https://eipw.online/2.0/smit",
      jobTitle: "Debater and Tech Lead, Kronicle",
      description: DESC,
      worksFor: { "@type": "Organization", name: "Kronicle, KIIT University" },
      alumniOf: [{ "@type": "CollegeOrUniversity", name: "IIT Madras" }],
      nationality: { "@type": "Country", name: "India" },
      alternateName: ["Smit Patil", "sbktckp"],
      affiliation: [
        {
          "@type": "Organization",
          name: "Kronicle, the Official Debating Society of KIIT University",
          location: {
            "@type": "Place",
            name: "KIIT University, Bhubaneswar",
            address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
          },
        },
        { "@type": "Organization", name: "Examlytics", url: "https://examlytics.in" },
      ],
      knowsAbout: ["British Parliamentary debating", "Asian Parliamentary debating", "Debating", "Web development", "Next.js", "TypeScript"],
      sameAs,
    },
    {
      "@type": "FAQPage",
      "@id": "https://eipw.online/2.0/smit#faq",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "EIPW 2.0", item: "https://eipw.online/2.0" },
        { "@type": "ListItem", position: 2, name: NAME, item: "https://eipw.online/2.0/smit" },
      ],
    },
  ],
};

const extensions = [
  { t: "EIPW 2.0", d: "The website for East India Pre-Worlds 2.0. You’re standing in it.", href: "/2.0" },
  { t: "Examlytics", d: "A computer-based testing platform for NEET, JEE, CUET, GATE and UPSC CSE. Founder & CEO.", href: "https://examlytics.in" },
  { t: "Verve Run Club", d: "Website, ticketing and live results for a Bhubaneswar running club.", href: "https://ververun.club" },
  { t: "Kamakshi & HeForShe", d: "A protest-zine website for a KIIT gender-equality society. Still in prep time." },
];

const roles = [
  ["Tech Lead", "Kronicle DebSoc"],
  ["Founder & CEO", "Examlytics"],
  ["Director of Growth & Technology", "Verve Run Club"],
  ["Full Stack Engineer", "NEXelite Media"],
  ["Tech Lead", "Kamakshi & HeForShe"],
];

export default function SmitPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main id="top" className="sm">
        <header className="sm-hero">
          <Wheel className="sm-wheel" />
          <div className="wrap sm-hero-in">
            <Reveal className="sm-hero-copy">
              <p className="eyebrow">Behind the site</p>
              <h1>
                <span>Smit Bharat</span> <span>Patil</span>
              </h1>
              <p className="sm-role">PM in general. 1st Prop in APD, Opening Gov in BPD.</p>
              <div className="sm-cta">
                <a className="btn btn-rust" href="https://smit.website" target="_blank" rel="me noopener">
                  smit.website <span aria-hidden="true">↗</span>
                </a>
                <a className="btn btn-ghost" href="https://www.linkedin.com/in/sbktckp" target="_blank" rel="me noopener">
                  LinkedIn
                </a>
              </div>
            </Reveal>
            <Reveal className="sm-photo-wrap" delay={120}>
              <Image className="sm-photo" src="/assets/smit-portrait.jpg" alt="Smit Bharat Patil" width={700} height={700} priority sizes="(max-width: 640px) 70vw, 320px" />
            </Reveal>
          </div>
        </header>

        <section className="section about">
          <div className="wrap two-col">
            <Reveal>
              <p className="eyebrow">01 / The case</p>
              <h2>
                Define. Set the burden. <em>Run the line.</em>
              </h2>
            </Reveal>
            <Reveal className="about-copy" delay={120}>
              <p className="lead">
                I debate both APD and BPD, and in both I mostly speak Prime Minister: 1st Prop in Asian Parliamentary,
                Opening Government in British Parliamentary.
              </p>
              <p>
                I’m from <strong>Kronicle</strong>, the Official Debating Society of KIIT University, Bhubaneswar, where
                I’m Tech Lead. When the circuit needed a website, I built one for East India Pre-Worlds 2.0. Always
                happy to take a point of information.
              </p>
              <div className="tags">
                <span>APD · 1st Prop (PM)</span>
                <span>BPD · Opening Gov (PM)</span>
                <span>Kronicle, KIIT</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section sm-alt">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">02 / Extensions</p>
              <h2>
                What I’ve <em>built.</em>
              </h2>
            </Reveal>
            <ul className="sm-grid">
              {extensions.map((w, i) => (
                <Reveal as="li" key={w.t} className="sm-card" delay={i * 70}>
                  <h3>{w.t}</h3>
                  <p>{w.d}</p>
                  {w.href && (
                    <a className="sm-go" href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                      {w.href === "/2.0" ? "Back to the site" : "Visit"} <i aria-hidden="true">↗</i>
                    </a>
                  )}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="wrap two-col">
            <Reveal>
              <p className="eyebrow">03 / Off the floor</p>
              <h2>
                When I’m not <em>speaking.</em>
              </h2>
            </Reveal>
            <Reveal className="about-copy" delay={120}>
              <ul className="sm-list">
                {roles.map(([r, o]) => (
                  <li key={r + o}>
                    <b>{r}</b>
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
              <ul className="sm-list sm-edu">
                <li>
                  <b>B.Tech, Computer Science &amp; Engineering</b>
                  <span>KIIT University, 2024 – 2028</span>
                </li>
                <li>
                  <b>BS in Data Science &amp; Applications</b>
                  <span>IIT Madras, 2024 – 2028</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="section sm-alt" aria-labelledby="faq-smit">
          <div className="wrap two-col">
            <Reveal>
              <p className="eyebrow">04 / Questions</p>
              <h2 id="faq-smit">
                Quick <em>answers.</em>
              </h2>
            </Reveal>
            <Reveal className="sm-faq" delay={120}>
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <Reveal>
              <p className="eyebrow">05 / Points of information</p>
              <h2>
                Find me <em>elsewhere.</em>
              </h2>
            </Reveal>
            <Reveal className="tags sm-poi" delay={100}>
              {sameAs.map((u) => (
                <a key={u} href={u} rel="me noopener" target="_blank">
                  {u.replace("https://", "").replace("www.", "")}
                </a>
              ))}
            </Reveal>
          </div>
        </section>
      </main>
      <a className="btn btn-amber sm-float" href="/2.0">
        <span aria-hidden="true">←</span> Back to main site
      </a>
      <Footer />
    </>
  );
}
