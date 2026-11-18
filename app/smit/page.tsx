import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./smit.css";

const NAME = "Smit Bharat Patil";
const URL_PATH = "/smit";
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
  alternates: { canonical: URL_PATH },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    type: "profile",
    url: URL_PATH,
    title: TITLE,
    description: DESC,
    siteName: "EIPW 2.0",
    firstName: "Smit",
    lastName: "Patil",
    images: [{ url: "/assets/smit.jpg", width: 900, height: 1100, alt: "Smit Bharat Patil speaking at a podium" }],
  },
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
      familyName: "Patil",
      image: "https://eipw.online/assets/smit.jpg",
      url: "https://eipw.online/smit",
      jobTitle: "Debater and Tech Lead, Kronicle",
      description: DESC,
      worksFor: { "@type": "Organization", name: "Kronicle, KIIT University" },
      alumniOf: [{ "@type": "CollegeOrUniversity", name: "IIT Madras" }],
      affiliation: [
        { "@type": "Organization", name: "Kronicle, the Official Debating Society of KIIT University" },
        { "@type": "Organization", name: "Examlytics", url: "https://examlytics.in" },
      ],
      knowsAbout: ["British Parliamentary debating", "Asian Parliamentary debating", "Debating", "Web development", "Next.js", "TypeScript"],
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

const extensions = [
  { t: "EIPW 2.0", d: "Built the website for East India Pre-Worlds 2.0. You're standing in it.", href: "/" },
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
    <main className="sx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="sx-wrap">
        <nav className="sx-top" aria-label="Page">
          <Link href="/">← Back to EIPW 2.0</Link>
        </nav>

        <header className="sx-head">
          <Image className="sx-photo" src="/assets/smit-face.jpg" alt="Smit Bharat Patil speaking at a podium" width={600} height={600} priority sizes="150px" />
          <div>
            <h1>Smit Bharat Patil</h1>
            <p className="sx-role">PM in general. 1st Prop in APD, Opening Gov in BPD.</p>
            <p className="sx-links">
              <a href="https://smit.website" target="_blank" rel="me noopener">smit.website</a>
              <a href="https://www.linkedin.com/in/sbktckp" target="_blank" rel="me noopener">LinkedIn</a>
              <a href="https://github.com/sbktckp" target="_blank" rel="me noopener">GitHub</a>
            </p>
          </div>
        </header>

        <section aria-labelledby="case-smit">
          <h2 id="case-smit">The case</h2>
          <p>
            I debate both APD and BPD, and in both I mostly speak Prime Minister: 1st Prop in Asian Parliamentary, Opening Government in British Parliamentary. Define the
            motion, set the burden, run the line and take the points of information. I’m from Kronicle, the Official
            Debating Society of KIIT University, Bhubaneswar, where I’m Tech Lead. When the circuit needed a website,
            I built one for East India Pre-Worlds 2.0.
          </p>
        </section>

        <section aria-labelledby="speaker-smit">
          <h2 id="speaker-smit">Speaker profile</h2>
          <ul className="sx-list">
            <li><b>APD</b><span>Prime Minister (1st Prop)</span></li>
            <li><b>BPD</b><span>Prime Minister (Opening Government)</span></li>
            <li><b>Home society</b><span>Kronicle, KIIT University</span></li>
          </ul>
        </section>

        <section aria-labelledby="ext-smit">
          <h2 id="ext-smit">Extensions</h2>
          <ul className="sx-list">
            {extensions.map((w) => (
              <li key={w.t}>
                {w.href ? (
                  <a href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                    {w.t}
                  </a>
                ) : (
                  <b>{w.t}</b>
                )}
                <span>{w.d}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="now-smit">
          <h2 id="now-smit">Off the floor</h2>
          <ul className="sx-list">
            {roles.map(([r, o]) => (
              <li key={r + o}>
                <b>{r}</b>
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="edu-smit">
          <h2 id="edu-smit">Education</h2>
          <ul className="sx-list">
            <li><b>B.Tech, Computer Science &amp; Engineering</b><span>KIIT University, 2024 – 2028</span></li>
            <li><b>BS in Data Science &amp; Applications</b><span>IIT Madras, 2024 – 2028</span></li>
          </ul>
        </section>

        <section aria-labelledby="poi-smit">
          <h2 id="poi-smit">Points of information</h2>
          <p className="sx-links">
            {sameAs.map((u) => (
              <a key={u} href={u} rel="me noopener" target="_blank">
                {u.replace("https://", "").replace("www.", "")}
              </a>
            ))}
          </p>
        </section>

        <footer className="sx-foot">Made with ♥ by Smit Bharat Patil. This House believes you should always take the POI.</footer>
      </div>
    </main>
  );
}
