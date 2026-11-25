import { siteConfig } from "./config";

export const SITE_URL = "https://eipw.online";
const EDITION_URL = `${SITE_URL}/2.0`;

const org = {
  "@type": "Organization",
  "@id": `${EDITION_URL}#kronicle`,
  name: "Kronicle",
  alternateName: "Kronicle, the Official Debating Society of KIIT University",
  url: EDITION_URL,
  logo: `${SITE_URL}/logo.png`,
  slogan: "per virtutem veritas",
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "KIIT University",
    address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
  },
  sameAs: [siteConfig.links.instagram, siteConfig.links.facebook, siteConfig.links.youtube],
  contactPoint: siteConfig.contacts.map((c) => ({
    "@type": "ContactPoint",
    name: c.name,
    contactType: c.role,
    telephone: c.phone.replace(/\s/g, ""),
    availableLanguage: ["English", "Hindi", "Bengali", "Odia"],
  })),
};

const capNames = siteConfig.caps.map((c) => `${c.first ?? ""} ${c.last ?? ""}`.trim()).filter(Boolean);

const event = {
  "@type": "EducationEvent",
  "@id": `${EDITION_URL}#event`,
  name: siteConfig.fullName,
  alternateName: [siteConfig.name, "EIPW", "EIPW 2026", "East India Pre-Worlds 2026"],
  description:
    "East India Pre-Worlds 2.0 (EIPW 2.0) is an online British Parliamentary (BP) debating tournament hosted by Kronicle, KIIT University, on 5th–6th December 2026, with Open, Novice and Schools divisions and an INR 65,000 prize pool.",
  url: EDITION_URL,
  image: [`${SITE_URL}/assets/eipw-poster.jpeg`, `${SITE_URL}/opengraph-image`],
  startDate: "2026-12-05T09:00:00+05:30",
  endDate: "2026-12-06T20:00:00+05:30",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  location: { "@type": "VirtualLocation", name: "Zoom & Discord", url: EDITION_URL },
  inLanguage: "en",
  isAccessibleForFree: false,
  educationalLevel: ["Open", "Novice", "Schools"],
  keywords: "debate, British Parliamentary, BP debate, BPD, pre-worlds, WUDC, debating tournament, India",
  organizer: { "@id": `${EDITION_URL}#kronicle` },
  performer: capNames.map((name) => ({ "@type": "Person", name, jobTitle: "Chief Adjudicator" })),
  offers: [
    {
      "@type": "Offer",
      name: "Indian participants (per speaker / judge)",
      price: siteConfig.fees.india.amount,
      priceCurrency: siteConfig.fees.india.currency,
      url: siteConfig.links.register,
      availability: "https://schema.org/InStock",
      validThrough: "2026-12-04T23:59:00+05:30",
    },
    {
      "@type": "Offer",
      name: "International participants (per speaker / judge)",
      price: siteConfig.fees.intl.amount,
      priceCurrency: siteConfig.fees.intl.currency,
      url: siteConfig.links.register,
      availability: "https://schema.org/InStock",
      validThrough: "2026-12-04T23:59:00+05:30",
    },
  ],
};

const website = {
  "@type": "WebSite",
  "@id": `${EDITION_URL}#website`,
  url: EDITION_URL,
  name: siteConfig.fullName,
  alternateName: siteConfig.name,
  inLanguage: "en",
  publisher: { "@id": `${EDITION_URL}#kronicle` },
  about: { "@id": `${EDITION_URL}#event` },
};

const faq = {
  "@type": "FAQPage",
  "@id": `${EDITION_URL}#faq`,
  mainEntity: siteConfig.faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const homeJsonLd = { "@context": "https://schema.org", "@graph": [website, org, event, faq] };
