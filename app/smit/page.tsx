import type { Metadata } from "next";
import Link from "next/link";

const NAME = "Smit Bharat Patil";
const URL_PATH = "/smit";
const TITLE = "Smit Bharat Patil | Web Developer & Builder of the EIPW 2.0 Website";
const DESC =
  "Smit Bharat Patil is a developer who designed and built the East India Pre-Worlds (EIPW 2.0) website for Kronicle, the debating society of KIIT University, Bhubaneswar.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "Smit Bharat Patil",
    "Smit Patil",
    "Smit Patil developer",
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
  openGraph: { type: "profile", url: URL_PATH, title: TITLE, description: DESC, siteName: "EIPW 2.0", firstName: "Smit", lastName: "Patil" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const sameAs = ["https://smit.website"];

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
      url: "https://eipw.online/smit",
      jobTitle: "Web Developer",
      knowsAbout: ["Web development", "Next.js", "React", "TypeScript", "SEO"],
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

export default function SmitPage() {
  return (
    <main className="smit">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="smit-card">
        <p className="eyebrow">Made with ♥</p>
        <h1>
          Smit Bharat <em>Patil</em>
        </h1>
        <p className="smit-lead">Developer &amp; builder of the EIPW 2.0 website.</p>

        <section aria-labelledby="about-smit">
          <h2 id="about-smit">About</h2>
          <p>
            I’m Smit Bharat Patil — I design and build fast, accessible, search-friendly websites. I designed and
            developed the official website for <strong>East India Pre-Worlds 2.0</strong>, the online British
            Parliamentary debating tournament hosted by <strong>Kronicle</strong>, the Official Debating Society of
            KIIT University, Bhubaneswar.
          </p>
        </section>

        <section aria-labelledby="work-smit">
          <h2 id="work-smit">Featured work</h2>
          <ul>
            <li>
              <Link href="/">EIPW 2.0 — East India Pre-Worlds</Link>: tournament site with schedule, prize pool,
              registration, IA/SA and Equity/Tab applications. Built with Next.js, React and TypeScript.
            </li>
          </ul>
        </section>

        <section aria-labelledby="links-smit">
          <h2 id="links-smit">Elsewhere</h2>
          <ul>
            <li>
              <a href="https://smit.website" rel="me noopener" target="_blank">
                smit.website
              </a>
            </li>
          </ul>
        </section>

        <Link className="btn btn-rust" href="/">
          ← Back to EIPW 2.0
        </Link>
      </article>
    </main>
  );
}
