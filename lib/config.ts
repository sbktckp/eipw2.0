// ============================================================
//  EIPW 2.0 — everything that changes lives in THIS file.
//  "#" links and "TBA" values are placeholders waiting on info.
// ============================================================

export type LinkKey = "register" | "iasa" | "instagram";
export type Highlight = { role: string; event: string };
export type Cap = {
  label: string;
  tba?: boolean;
  first?: string;
  last?: string;
  poster?: string;
  highlights?: Highlight[];
};
export type ScheduleItem = { time: string; title: string; note?: string };
export type ScheduleDay = { num?: string; day: string; date?: string; items: ScheduleItem[] };
export type Convenor = { name: string; role: string; phone: string };
export type FaqCategory = "Basics" | "Registration" | "Rules";
export type Faq = { cat: FaqCategory; q: string; a: string };

export const siteConfig = {
  name: "EIPW 2.0",
  fullName: "East India Pre-Worlds 2.0",

  // A "#" link shows a "coming soon" toast instead of navigating.
  links: {
    register: "https://forms.gle/zw5qFtpCqUsb4pM67", // Reg button (registration form)
    iasa: "https://forms.gle/kzHGN7dEfGgfqz3j7", // IA / SA application form
    instagram: "https://www.instagram.com/kronicle_official/",
  } satisfies Record<LinkKey, string>,

  fees: {
    india: { currency: "INR", amount: 600 },
    intl: { currency: "USD", amount: 10 },
  },
  // All-day event, end date exclusive (iCalendar / Google Calendar convention).
  eventDates: { start: "20261205", endExclusive: "20261207" },
  instagramHandle: "@kronicle_official",

  // Countdown target (IST). The time of day is a guess — change as needed.
  eventStart: "2026-12-05T09:00:00+05:30",

  prizePool: "TBA",

  // Schedule — leave empty to show the "drops soon" state. Example:
  // [{ day: "Day 1", date: "Sat · 5 Dec", items: [{ time: "09:00 IST", title: "Opening" }] }]
  schedule: [] as ScheduleDay[],

  caps: [
    {
      label: "CAP #1",
      first: "Vansh",
      last: "Chadha",
      poster: "/assets/cap-vansh.jpeg",
      highlights: [
        { role: "DCA", event: "Wollongong Australs 2026" },
        { role: "DCA", event: "Guangzhou UADC 2025" },
        { role: "Grand Finalist", event: "Kuantan ABP 2025" },
        { role: "Semi Finalist", event: "Krabi ABP 2024" },
        { role: "ESL Quarter Finalist", event: "Sofia WUDC 2026" },
        { role: "EFL Finals Chair", event: "Hanoi ABP 2026" },
        { role: "ESL Semi Judge", event: "Dutch EUDC 2026" },
      ],
    },
    { label: "CAP #2", tba: true },
  ] as Cap[],

  contacts: [
    { name: "Rajat", role: "Convenor", phone: "+91 90632 00395" },
    { name: "Alitiya", role: "Co-Convenor", phone: "+91 91473 88235" },
    { name: "Ayetri", role: "Co-Convenor", phone: "+91 63674 63650" },
    { name: "Debarghya", role: "Co-Convenor", phone: "+91 62896 27738" },
  ] as Convenor[],

  faqs: [
    { cat: "Basics", q: "What format is EIPW 2.0?", a: "British Parliamentary Debate (BPD)." },
    {
      cat: "Basics",
      q: "Who can participate?",
      a: "EIPW 2.0 has Open, Novice and Schools divisions. Registration is per speaker and per judge.",
    },
    {
      cat: "Basics",
      q: "Where does it take place?",
      a: "Fully online, on Zoom and Discord, on 5th and 6th December 2026.",
    },
    {
      cat: "Registration",
      q: "How do I register?",
      a: "Hit the Reg button anywhere on this page to open the registration form. Adjudicators and speakers who want to join as individuals can apply with the IA / SA button — those applications are open now.",
    },
    {
      cat: "Registration",
      q: "How much does it cost?",
      a: "INR 600 per speaker/judge for Indian participants, and USD 10 per speaker/judge for international participants.",
    },
    {
      cat: "Registration",
      q: "What is the prize pool?",
      a: "To be announced. Keep an eye on this page and on Kronicle’s Instagram.",
    },
    {
      cat: "Rules",
      q: "What is the adjudicator policy?",
      a: "EIPW 2.0 follows an N = N − 2 adjudicator policy. Details will be shared along with registration.",
    },
    {
      cat: "Rules",
      q: "Who is on the Chief Adjudicator Panel?",
      a: "Vansh Chadha is CAP #1. The next CAP will be revealed soon.",
    },
  ] as Faq[],
};

export const digits = (phone: string) => phone.replace(/\D/g, "");
export const pad2 = (n: number) => String(n).padStart(2, "0");
