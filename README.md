# EIPW 2.0 · East India Pre-Worlds

Website for East India Pre-Worlds 2.0, an online British Parliamentary
debating tournament hosted by Kronicle, KIIT University's debating society, on
5–6 December 2026. It carries registration, the schedule, the chief
adjudication panel (CAP), FAQs and contacts for teams joining over Zoom and
Discord from India and abroad.

**Live:** [eipw.online](https://eipw.online)

Next.js 16 (App Router) · React 19 · TypeScript · plain CSS. No UI or animation
libraries: every effect is hand-written.

## Highlights

- **One config file.** Dates, links, schedule, CAP, FAQs and
  contacts all live in [`lib/config.ts`](lib/config.ts), so organisers update
  the site without touching components. A `#` link shows a "coming soon" toast
  instead of a dead link.
- **Schedule in three time zones.** Every slot is listed in IST, GMT and SGT,
  and the visitor's choice is remembered.
- **"Pick your room"**: a phone-first swipeable deck with one card per way into
  the tournament (register, find a teammate, apply as an adjudicator, join the
  equity team).
- **Hand-built motion:** a departure-board split-flap headline, a countdown, a
  parallax sunset hero, magnetic buttons and pointer tilt, all switched off for
  visitors who ask for reduced motion.
- **Edition-ready URLs.** The site lives under `/2.0`; `/` redirects there
  temporarily so next year's edition can take over at `/3.0`.
- **SEO:** JSON-LD for the online event, organiser and FAQ, generated Open
  Graph images, sitemap, robots rules and a web app manifest.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 (redirects to /2.0)
npm run typecheck
npm run build
```

No environment variables are needed. `NEXT_PUBLIC_SITE_URL` optionally sets the
canonical domain; on Vercel it falls back to the production URL.

## Structure

```
app/
  2.0/            the tournament site
  smit/           organiser profile page
  opengraph-image.tsx, sitemap.ts, robots.ts, manifest.ts
components/       Hero, Rooms, Details, Cap, Faq, Contact, ScheduleModal, motion helpers
lib/
  config.ts       all editable content
  seo.ts          JSON-LD
legacy-static/    the first, plain HTML/CSS/JS version of the site, kept for reference
```

## Credits

Built by [Smit Patil](https://smit.website), Tech Lead at Kronicle. Tournament
names, posters and photographs belong to the organisers.
