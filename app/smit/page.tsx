import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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

const work = [
  { t: "Examlytics", d: "A computer-based testing platform for NEET, JEE, CUET, GATE and UPSC CSE.", href: "https://examlytics.in" },
  { t: "Verve Run Club", d: "Website, ticketing and live results for a Bhubaneswar running club.", href: "https://ververun.club" },
  { t: "EIPW 2.0", d: "The website for East India Pre-Worlds 2.0, an online BPD tournament.", href: "/" },
  { t: "Kamakshi & HeForShe", d: "A protest-zine website for a KIIT gender-equality society. In development." },
  { t: "Clipency, Narva, Ekam Finance, NEXelite Media", d: "A campaign platform, a storefront, a personal finance platform and an agency site." },
];

const roles = [
  ["Founder & CEO", "Examlytics"],
  ["Director of Growth & Technology", "Verve Run Club"],
  ["Full Stack Engineer", "NEXelite Media"],
  ["Tech Lead", "Kronicle DebSoc, Kamakshi & HeForShe"],
  ["IT Consultant", "Infiltrix"],
];

export default function SmitPage() {
  return (
    <main className="sx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="sx-wrap">
        <nav className="sx-top" aria-label="Page">
          <Link href="/">← EIPW 2.0</Link>
        </nav>

        <header className="sx-head">
          <Image className="sx-photo" src="/assets/smit.jpg" alt="Smit Bharat Patil" width={900} height={1100} priority sizes="160px" />
          <div>
            <h1>Smit Bharat Patil</h1>
            <p className="sx-role">Engineer, developer and entrepreneur based in India.</p>
            <p className="sx-links">
              <a href="https://smit.website" target="_blank" rel="me noopener">smit.website</a>
              <a href="https://www.linkedin.com/in/sbktckp" target="_blank" rel="me noopener">LinkedIn</a>
              <a href="https://github.com/sbktckp" target="_blank" rel="me noopener">GitHub</a>
            </p>
          </div>
        </header>

        <section aria-labelledby="about-smit">
          <h2 id="about-smit">About</h2>
          <p>
            I’m the Founder &amp; CEO of <a href="https://examlytics.in" target="_blank" rel="noopener">Examlytics</a>, an
            AI-powered exam-prep platform, and I’ve worked across fintech, agency and creator-economy projects. I built
            this website for East India Pre-Worlds 2.0, hosted by Kronicle, the Official Debating Society of KIIT
            University, Bhubaneswar, where I’m also Tech Lead.
          </p>
        </section>

        <section aria-labelledby="work-smit">
          <h2 id="work-smit">Work</h2>
          <ul className="sx-list">
            {work.map((w) => (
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
          <h2 id="now-smit">Currently</h2>
          <ul className="sx-list">
            {roles.map(([r, o]) => (
              <li key={r}>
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

        <section aria-labelledby="stack-smit">
          <h2 id="stack-smit">Tools</h2>
          <p>Next.js, React, TypeScript, Tailwind CSS, Three.js, Supabase and Postgres, Python, Vercel, Git, Docker.</p>
        </section>

        <section aria-labelledby="links-smit">
          <h2 id="links-smit">Elsewhere</h2>
          <p className="sx-links">
            {sameAs.map((u) => (
              <a key={u} href={u} rel="me noopener" target="_blank">
                {u.replace("https://", "").replace("www.", "")}
              </a>
            ))}
          </p>
        </section>

        <footer className="sx-foot">Made with ♥ by Smit Bharat Patil</footer>
      </div>
    </main>
  );
}
