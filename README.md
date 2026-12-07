<h1 align="center">EIPW 2.0</h1>
<p align="center"><b>The website for East India Pre-Worlds 2.0, an online British Parliamentary debating tournament.</b><br>Hosted by Kronicle, the debating society of KIIT University, on 5 and 6 December 2026, for teams joining over Zoom and Discord from India and abroad.</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/dependencies-only%20Next%20%2B%20React-16a34a?style=for-the-badge" alt="Only Next and React" />
</p>

<p align="center">
  <a href="https://eipw.online"><b>eipw.online</b></a> &nbsp;·&nbsp;
  <a href="https://smit.website/work/eipw-2">case study</a> &nbsp;·&nbsp;
  <a href="#read-the-code-in-this-order">read the code</a>
</p>

<p align="center"><img src=".github/preview.png" alt="EIPW 2.0, East India Pre-Worlds" width="88%" /></p>

---

## WHAT THIS IS

Debaters decide in seconds whether a tournament looks serious. This site had to carry registration, the schedule, the chief adjudication panel (CAP), the rules and the contacts, look like an event worth flying in for, and stay easy for non-developers on the organising team to update the night before.

The whole site runs on **Next.js and React alone**: no UI kit, no animation library. Every effect on the page is written by hand in plain CSS and TypeScript, which keeps the site fast on a phone on a weak connection.

## WHAT I BUILT

| | |
|---|---|
| **One file to edit** | Dates, links, the schedule, the CAP, FAQs and contacts all live in [`lib/config.ts`](lib/config.ts). Organisers change one file and the whole site follows. A link set to `#` shows a "coming soon" toast instead of a dead link. |
| **Schedule in three time zones** | Every slot shows in IST, GMT or SGT, and the site remembers the visitor's choice. |
| **"Pick your room"** | A phone-first swipeable deck with one card for each way into the tournament: register, find a teammate, apply as an adjudicator, or join the equity team. |
| **Hand-built motion** | A departure-board split-flap headline, a countdown, a parallax sunset hero, magnetic buttons and pointer tilt. All of it switches off for visitors who ask for reduced motion. |
| **Edition-ready URLs** | The site lives under `/2.0`. The root redirects there temporarily, so next year's edition can take over at `/3.0` without breaking a single shared link. |
| **Search and sharing** | JSON-LD for the online event, the organiser and the FAQ, generated Open Graph images, a sitemap, robots rules and a web app manifest. |

## READ THE CODE IN THIS ORDER

1. **[`lib/config.ts`](lib/config.ts)**: content as data. Notice how schedule rows are typed and how a time like `9:00` becomes `09:00` in one helper.
2. **[`app/2.0/page.tsx`](app/2.0/page.tsx)**: how the page is assembled from sections, with JSON-LD injected safely.
3. **[`components/SplitFlap.tsx`](components/SplitFlap.tsx)**: the departure-board text effect, letter by letter.
4. **[`components/Rooms.tsx`](components/Rooms.tsx)**: a swipe deck that tracks whichever card is centred.
5. **[`components/ScheduleModal.tsx`](components/ScheduleModal.tsx)**: the time-zone switch, remembered in `localStorage`, failing quietly when storage is blocked.
6. **[`components/MotionFX.tsx`](components/MotionFX.tsx)**: one global motion layer (scroll progress, parallax, tilt, magnetic buttons) that respects reduced motion.
7. **[`next.config.ts`](next.config.ts)**: the edition redirects.

## RUN IT LOCALLY

```bash
git clone https://github.com/sbktckp/eipw2.0.git
cd eipw2.0
npm install
npm run dev        # http://localhost:3000, redirects to /2.0
npm run typecheck
npm run build
```

No environment variables are needed. `NEXT_PUBLIC_SITE_URL` can set the canonical domain; on Vercel it falls back to the production URL automatically.

## STRUCTURE

```
app/
  2.0/            the tournament site
  smit/           organiser profile page
  opengraph-image.tsx, sitemap.ts, robots.ts, manifest.ts
components/       Hero, Rooms, Details, Cap, Faq, Contact, ScheduleModal, motion helpers
lib/
  config.ts       every piece of editable content
  seo.ts          JSON-LD
legacy-static/    the first version of the site in plain HTML, CSS and JavaScript, kept for comparison
```

`legacy-static/` is worth a look if you are learning: it is the same site before it moved to Next.js, so you can compare a hand-rolled static page with the component version.

## WHAT I LEARNED

- **Make content editable by the people who own it.** One typed config file means organisers can change the schedule without touching a component.
- **You rarely need an animation library.** CSS transforms, `requestAnimationFrame` and an `IntersectionObserver` covered every effect here.
- **Plan URLs for the next edition on day one.** A temporary redirect at the root costs nothing now and saves every old link next year.

---

<p align="center">Built by <a href="https://smit.website"><b>Smit Bharat Patil</b></a>, Tech Lead at Kronicle.<br><sub>Tournament names, posters and photographs belong to the organisers. The code is shared so others can learn from it.</sub></p>
