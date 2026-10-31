// ============================================================
//  EIPW 2.0 — edit everything that changes in THIS file.
//  Anything marked TBA / "#" is a placeholder waiting on info.
// ============================================================
window.EIPW = {
  // Replace "#" with the real Google Form / link. "#" shows a "coming soon" toast.
  links: {
    register: "#",   // Reg button
    iasa: "#",       // IA / SA application button
    whatsapp: "",    // optional group / channel link
    instagram: "https://www.instagram.com/kronicle_official/"
  },

  // Countdown target (IST). Time of day is a guess — change as needed.
  eventStart: "2026-12-05T09:00:00+05:30",

  prizePool: "TBA",

  // Schedule — leave empty to show "releasing soon".
  // Example:
  // schedule: [
  //   { day: "Day 1", date: "5th December 2026", items: [
  //       { time: "09:00 IST", title: "Briefing & Opening" },
  //       { time: "10:00 IST", title: "Round 1" } ] },
  //   { day: "Day 2", date: "6th December 2026", items: [ ... ] }
  // ]
  schedule: [],

  // CAP panel. `poster` is an image path; omit it (or set tba: true) for a placeholder card.
  caps: [
    {
      first: "Vansh", last: "Chadha", name: "Vansh Chadha", label: "CAP #1", poster: "assets/cap-vansh.jpeg",
      highlights: [
        { role: "DCA", event: "Wollongong Australs 2026" },
        { role: "DCA", event: "Guangzhou UADC 2025" },
        { role: "Grand Finalist", event: "Kuantan ABP 2025" },
        { role: "Semi Finalist", event: "Krabi ABP 2024" },
        { role: "ESL Quarter Finalist", event: "Sofia WUDC 2026" },
        { role: "EFL Finals Chair", event: "Hanoi ABP 2026" },
        { role: "ESL Semi Judge", event: "Dutch EUDC 2026" }
      ]
    },
    { tba: true, label: "CAP #2" }
  ],

  contacts: [
    { name: "Rajat",     role: "Convenor",    phone: "+91 90632 00395" },
    { name: "Alitiya",   role: "Co-Convenor", phone: "+91 91473 88235" },
    { name: "Ayetri",    role: "Co-Convenor", phone: "+91 63674 63650" },
    { name: "Debarghya", role: "Co-Convenor", phone: "+91 62896 27738" }
  ]
};
