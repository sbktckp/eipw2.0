// ============================================================
//  EIPW 2.0: everything that changes lives in THIS file.
//  "#" links and "TBA" values are placeholders waiting on info.
// ============================================================

export type LinkKey = "register" | "teammate" | "iasa" | "equity" | "tab" | "instagram" | "facebook" | "youtube";
export type Cap = {
  label: string;
  tba?: boolean;
  first?: string;
  last?: string;
  poster?: string;
};
export type ScheduleKind = "checkin" | "draws" | "round" | "break" | "ceremony";
export type ScheduleItem = {
  title: string;
  kind: ScheduleKind;
  closed?: boolean;
  /** Start/end as "HH:MM" or "HH:MM – HH:MM", per timezone. */
  times: { ist: string; gmt: string; sgt: string };
};
export type ScheduleDay = { num?: string; day: string; date?: string; items: ScheduleItem[] };
export type Convenor = { name: string; role: string; phone: string; photo?: string };
export type FaqCategory = "Basics" | "Registration" | "Rules";
export type Faq = { cat: FaqCategory; q: string; a: string };

const fmt = (t: string) =>
  t
    .split("-")
    .map((p) => p.trim().replace(/^(\d):/, "0$1:"))
    .join(" – ");

const kindOf = (title: string): ScheduleKind =>
  /draws/i.test(title)
    ? "draws"
    : /check/i.test(title)
      ? "checkin"
      : /lunch/i.test(title)
        ? "break"
        : /ceremony|briefing/i.test(title)
          ? "ceremony"
          : "round";

const row = (title: string, gmt: string, ist: string, sgt: string): ScheduleItem => ({
  title: title.replace(/ \(closed\)/i, ""),
  kind: kindOf(title),
  closed: /\(closed\)/i.test(title) || undefined,
  times: { ist: fmt(ist), gmt: fmt(gmt), sgt: fmt(sgt) },
});

export const siteConfig = {
  name: "EIPW 2.0",
  fullName: "East India Pre-Worlds 2.0",

  // A "#" link shows a "coming soon" toast instead of navigating.
  links: {
    register: "https://forms.gle/yvnDDZTXPvez8A2z8", // Reg button (registration form)
    teammate: "https://forms.gle/b5dWnTpzdYwxxnmy5", // Teammate Finder form (find a partner before registering)
    iasa: "https://forms.gle/kzHGN7dEfGgfqz3j7", // IA / SA application form
    equity: "https://forms.gle/Cub9YWGjyLDmRNz9A", // Equity team application
    tab: "https://forms.gle/ZGHD8BmZ4icMCgrw6", // Tab team application
    instagram: "https://www.instagram.com/kronicle_official/",
    facebook: "https://www.facebook.com/share/1Ejc7aBEDk/",
    youtube: "https://youtube.com/@kroniclekiituniversity6670",
  } satisfies Record<LinkKey, string>,

  fees: {
    india: { currency: "INR", amount: 600 },
    intl: { currency: "USD", amount: 10 },
  },
  instagramHandle: "@kronicle_official",

  // Countdown target (IST). The time of day is a guess; change as needed.
  eventStart: "2026-12-05T09:00:00+05:30",

  prizePool: "INR 65,000",
  prizeNote: "For international participants, the prize pool will be in adherence to the then currency conversion rates.",
  prizes: [
    { div: "Open", items: [["Winners", "12,000"], ["Runners Up", "8,000"], ["Finalists", "5,000 (×2)"]] },
    { div: "Novice", items: [["Winners", "7,000"], ["Runners Up", "5,000"], ["Finalists", "3,000 (×2)"]] },
    { div: "Schools", items: [["Winner", "5,000"]] },
    { div: "Judges", items: [["Best Judge", "5,000"], ["2nd Best Judge", "4,000"], ["3rd Best Judge", "3,000"]] },
  ] as { div: string; items: [string, string][] }[],

  // Equity & Tab team applications.
  teamDeadline: "20th November, 11:59 PM IST",
  teamClosesAt: "2026-11-20T23:59:00+05:30", // after this the Equity/Tab room shows as closed

  // Novice division eligibility (both must hold).
  novice: {
    breaks: 3, // at most this many open speaker breaks
    major: "No major breaks as judge or speaker (Worlds, UADC, ABP, etc.)",
  },

  // WGSM waiver (per team / per judge).
  waiver: { team: 1000, judge: 500 },

  // Schedule. Each row is row(title, GMT, IST, GMT+8). Add "(closed)" to a title to tag a closed round.
  schedule: [
    {
      num: "00",
      day: "Friday",
      date: "4 December",
      items: [
        row("Briefings", "13:30 - 14:30", "19:00 - 20:00", "21:30 - 22:30"),
      ],
    },
    {
      num: "01",
      day: "Saturday",
      date: "5 December",
      items: [
        row("Check-ins", "2:00 - 3:00", "7:30 - 8:30", "10:00 - 11:00"),
        row("R1 draws & motion", "3:30", "9:00", "11:30"),
        row("Round 1", "3:45 - 5:30", "9:15 - 11:00", "11:45 - 13:30"),
        row("R2 draws & motion", "5:45", "11:15", "13:45"),
        row("Round 2", "6:00 - 7:45", "11:30 - 13:15", "14:00 - 15:45"),
        row("Lunch break", "8:00 - 9:00", "13:30 - 14:30", "16:00 - 17:00"),
        row("R3 draws & motion", "9:15", "14:45", "17:15"),
        row("Round 3", "9:30 - 11:15", "15:00 - 16:45", "17:30 - 19:15"),
        row("R4 draws & motion", "11:30", "17:00", "19:30"),
        row("Round 4 (closed)", "11:45 - 13:30", "17:15 - 19:00", "19:45 - 21:30"),
      ],
    },
    {
      num: "02",
      day: "Sunday",
      date: "6 December",
      items: [
        row("Check-ins", "2:30 - 3:15", "8:00 - 8:45", "10:30 - 11:15"),
        row("R5 draws & motion", "3:30", "9:00", "11:30"),
        row("Round 5", "3:45 - 5:30", "9:15 - 11:00", "11:45 - 13:30"),
        row("Break ceremony", "5:30 - 6:15", "11:00 - 11:45", "13:30 - 14:15"),
        row("OR1 draws & motion", "6:30", "12:00", "14:30"),
        row("OR1", "6:45 - 8:15", "12:15 - 13:45", "14:45 - 16:15"),
        row("Lunch", "8:15 - 9:15", "13:45 - 14:45", "16:15 - 17:15"),
        row("OR2 draws & motion", "9:30", "15:00", "17:30"),
        row("OR2", "9:45 - 11:15", "15:15 - 16:45", "17:45 - 19:15"),
        row("OR3 draws & motion", "11:30", "17:00", "19:30"),
        row("OR3", "11:45 - 13:15", "17:15 - 18:45", "19:45 - 21:15"),
        row("Closing ceremony", "13:30 - 14:30", "19:00 - 20:00", "21:30 - 22:30"),
      ],
    },
  ] as ScheduleDay[],

  // Combined poster of the whole panel. Tapping it reveals the individual CAP cards.
  capPanel: "/assets/cap-panel.jpg",

  caps: [
    {
      label: "CAP #1",
      first: "Vansh",
      last: "Chadha",
      poster: "/assets/cap-vansh.jpeg", // credentials are on the poster itself
    },
    {
      label: "CAP #2",
      first: "Rushdoon",
      poster: "/assets/cap-rushdoon.jpeg", // credentials are on the poster itself
    },
    {
      label: "CAP #3",
      first: "Mauricio",
      poster: "/assets/cap-mauricio.png", // credentials are on the poster itself
    },
    {
      label: "CAP #4",
      first: "Maya",
      poster: "/assets/cap-maya.jpg", // credentials are on the poster itself
    },
  ] as Cap[],

  contacts: [
    { name: "Rajat", role: "Convenor", phone: "+91 90632 00395", photo: "/assets/rajat.jpg" },
    { name: "Alitiya", role: "Co-Convenor", phone: "+91 91473 88235", photo: "/assets/alitiya.jpg" },
    { name: "Ayetri", role: "Co-Convenor", phone: "+91 63674 63650", photo: "/assets/ayetri.jpg" },
    { name: "Debarghya", role: "Co-Convenor", phone: "+91 62896 27738", photo: "/assets/debarghya.jpg" },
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
      a: "Hit the Reg button anywhere on this page to open the registration form. Adjudicators and speakers who want to join as individuals can apply with the IA / SA button. Those applications are open now.",
    },
    {
      cat: "Registration",
      q: "I don't have a partner. Can I still participate?",
      a: "Yes. Fill out the Teammate Finder Form and we'll pair you up with a fellow debater. Please use it to find and confirm your partner before registering.",
    },
    {
      cat: "Registration",
      q: "How much does it cost?",
      a: "INR 600 per speaker/judge for Indian participants, and USD 10 per speaker/judge for international participants.",
    },
    {
      cat: "Registration",
      q: "What is the prize pool?",
      a: "A collective INR 65,000 across the Open, Novice and Schools divisions. For international participants, the prize pool will be in adherence to the then currency conversion rates.",
    },
    {
      cat: "Registration",
      q: "Is there a WGSM waiver?",
      a: "Yes: INR 1000 per team and INR 500 per judge.",
    },
    {
      cat: "Rules",
      q: "Who counts as a novice?",
      a: "Novice speakers must have 3 or fewer open speaker breaks, and no major breaks as a judge or speaker (Worlds, UADC, ABP, etc.).",
    },
    {
      cat: "Rules",
      q: "What is the adjudicator policy?",
      a: "EIPW 2.0 follows an N = N − 2 adjudicator policy.",
    },
    {
      cat: "Rules",
      q: "Who is on the Chief Adjudicator Panel?",
      a: "Vansh Chadha is CAP #1, Rushdoon is CAP #2, Mauricio is CAP #3 and Maya is CAP #4.",
    },
  ] as Faq[],
};

/** Path of this edition's home page. eipw.online redirects here (see next.config.ts). */
export const HOME = "/2.0";

export const digits = (phone: string) => phone.replace(/\D/g, "");
export const pad2 = (n: number) => String(n).padStart(2, "0");
