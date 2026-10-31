import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "EIPW 2.0 · East India Pre-Worlds — 5th–6th December 2026, online BPD. Registrations open.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// palette
const MINT = "#E4FDE1";
const GREEN = "#1A936F";
const CYAN = "#5ADCDF";
const RUST = "#A7371B";
const SLATE = "#575761";
const AMBER = "#FFBF46";
const INK = "#23232b";

const uri = (svg: string) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/* ---------------- illustrations as inline SVG ---------------- */

const wheelSvg = (c: string) => {
  const spokes = `<path d="M100 78V30M100 122v48M78 100H30M122 100h48M84.4 84.4 50.5 50.5M115.6 115.6l33.9 33.9M84.4 115.6l-33.9 33.9M115.6 84.4l33.9-33.9"/>`;
  const dots = [[100, 46], [100, 154], [46, 100], [154, 100], [61.8, 61.8], [138.2, 138.2], [61.8, 138.2], [138.2, 61.8]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><g fill="none" stroke="${c}" stroke-width="2.4">
    <circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="88" stroke-dasharray="2 5" stroke-width="3"/>
    <circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="22"/><circle cx="100" cy="100" r="9" fill="${c}"/>
    ${spokes}<g transform="rotate(22.5 100 100)">${spokes}</g>${dots}</g></svg>`;
};

const rays = (n: number, r: number) =>
  Array.from({ length: n }, (_, i) => {
    const a0 = (i * 2 * Math.PI) / n;
    const a1 = a0 + Math.PI / n;
    return `<path d="M${r} ${r}L${r + r * Math.cos(a0)} ${r + r * Math.sin(a0)}L${r + r * Math.cos(a1)} ${r + r * Math.sin(a1)}Z"/>`;
  }).join("");
const burstSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 1400"><g fill="#ffffff" fill-opacity="0.3">${rays(22, 700)}</g></svg>`;

const spikes = (n: number, r1: number, r2: number) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = (i * Math.PI) / n;
    const r = i % 2 ? r2 : r1;
    return `${100 + r * Math.cos(a)},${100 + r * Math.sin(a)}`;
  }).join(" ");
const badgeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
  <polygon points="${spikes(16, 98, 80)}" fill="${INK}" transform="translate(5 6)"/>
  <polygon points="${spikes(16, 98, 80)}" fill="${AMBER}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></svg>`;

const bridgeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 220"><defs>
  <pattern id="l" width="30" height="60" patternUnits="userSpaceOnUse"><path d="M0 0L15 60L30 0M0 60L15 0L30 60" fill="none" stroke="${SLATE}" stroke-width="3.4"/></pattern></defs>
  <g fill="${SLATE}"><path d="M120 150 Q250 40 420 62 L600 80 L780 62 Q950 40 1080 150 L1080 160 L120 160Z" fill="url(#l)" stroke="${SLATE}" stroke-width="3"/>
  <path d="M120 150 Q250 40 420 62 L600 80 L780 62 Q950 40 1080 150" fill="none" stroke="${SLATE}" stroke-width="8"/>
  <rect x="0" y="150" width="1200" height="18"/><rect x="100" y="150" width="38" height="70"/><rect x="1062" y="150" width="38" height="70"/></g></svg>`;

const birdSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 16"><path d="M0 8Q10 0 20 8Q30 0 40 8Q30 4 20 12Q10 4 0 8Z" fill="${INK}"/></svg>`;
const boatSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 44" fill="none"><path d="M2 32 Q40 44 78 32 L70 37 Q40 43 10 37Z" fill="${INK}"/>
  <circle cx="40" cy="11" r="3.6" fill="${INK}"/><path d="M40 15V30M40 19L32 26M40 19L47 24" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M52 6L30 42" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/></svg>`;

/* confetti: x, y, w, h, rotation, colour, round? */
const confetti: [number, number, number, number, number, string, boolean?][] = [
  [690, 40, 16, 34, 24, RUST], [740, 120, 14, 14, 0, GREEN, true], [650, 300, 12, 28, -30, AMBER],
  [1150, 250, 14, 30, 40, CYAN], [1110, 360, 16, 16, 0, RUST, true], [700, 380, 12, 26, 60, GREEN],
  [30, 300, 14, 30, -20, RUST], [620, 20, 12, 12, 0, CYAN, true], [1170, 150, 12, 26, -50, GREEN],
  [880, 14, 14, 30, 35, AMBER], [60, 24, 12, 12, 0, GREEN, true], [1050, 480, 14, 14, 0, AMBER, true],
  [610, 470, 14, 30, -40, CYAN], [980, 560, 12, 12, 0, RUST, true], [200, 470, 12, 28, 30, AMBER],
];

export default async function Image() {
  const dir = path.join(process.cwd(), "lib", "og-fonts");
  const [alfa, dm, fraunces, posterBuf] = await Promise.all([
    readFile(path.join(dir, "alfa-slab-one-latin-400-normal.woff")),
    readFile(path.join(dir, "dm-sans-latin-700-normal.woff")),
    readFile(path.join(dir, "fraunces-latin-600-italic.woff")),
    readFile(path.join(process.cwd(), "public", "assets", "eipw-poster.jpeg")),
  ]);
  const poster = `data:image/jpeg;base64,${posterBuf.toString("base64")}`;

  const pill = (text: string, bg: string, color = INK) => (
    <div
      key={text}
      style={{
        display: "flex", padding: "9px 20px", borderRadius: 999, background: bg, color, fontFamily: "DM", fontSize: 22,
        border: `3px solid ${INK}`, letterSpacing: 1, boxShadow: `4px 4px 0 ${INK}`,
      }}
    >
      {text}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden",
          background: `linear-gradient(180deg, ${CYAN} 0%, #a6ecdc 38%, ${MINT} 60%, #ffe3a8 82%, ${AMBER} 100%)`,
        }}
      >
        {/* sunburst rays */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={uri(burstSvg)} width={1400} height={1400} alt="" style={{ position: "absolute", left: -330, top: -560 }} />
        {/* giant Konark wheel */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={uri(wheelSvg(INK))} width={620} height={620} alt="" style={{ position: "absolute", right: -170, top: -200, opacity: 0.14, transform: "rotate(14deg)" }} />

        {/* birds */}
        {[[470, 88, 46, -8], [560, 128, 30, 6], [330, 20, 26, 0]].map(([x, y, w, r]) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={`${x}${y}`} src={uri(birdSvg)} width={w} height={w * 0.4} alt="" style={{ position: "absolute", left: x, top: y, opacity: 0.7, transform: `rotate(${r}deg)` }} />
        ))}

        {/* setting sun */}
        <div style={{ position: "absolute", left: 360, top: 440, width: 300, height: 300, borderRadius: 150, display: "flex",
          background: "radial-gradient(circle, #fff1c2 0%, #FFBF46 52%, #ff7a2f 100%)", boxShadow: "0 0 90px 36px rgba(255,170,60,0.55)" }} />

        {/* bridge + river + boat */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={uri(bridgeSvg)} width={1240} height={228} alt="" style={{ position: "absolute", left: -20, bottom: -22 }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 34, display: "flex", background: `linear-gradient(180deg, ${GREEN}, #0f6a4f)` }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={uri(boatSvg)} width={92} height={50} alt="" style={{ position: "absolute", left: 120, bottom: 22 }} />

        {/* confetti */}
        {confetti.map(([x, y, w, h, r, c, round], i) => (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: w, height: h, background: c, borderRadius: round ? 99 : 3, transform: `rotate(${r}deg)`, display: "flex", border: `2px solid ${INK}` }} />
        ))}

        {/* ---------- left: the title ---------- */}
        <div style={{ position: "absolute", left: 54, top: 36, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 999, background: "rgba(255,255,255,0.88)", border: `3px solid ${INK}`, fontFamily: "DM", fontSize: 21, letterSpacing: 4, color: RUST }}>
            KRONICLE, KIIT PRESENTS
          </div>

          <div style={{ display: "flex", marginTop: 6, fontFamily: "Alfa", fontSize: 214, lineHeight: 1, letterSpacing: -2, color: AMBER, WebkitTextStroke: `7px ${RUST}`, paintOrder: "stroke fill", textShadow: `10px 10px 0 ${RUST}` }}>
            EIPW
          </div>

          <div style={{ display: "flex", alignItems: "center", marginTop: -14 }}>
            <div style={{ display: "flex", fontFamily: "Alfa", fontSize: 128, lineHeight: 1, color: RUST, textShadow: `6px 6px 0 ${INK}`, transform: "rotate(-4deg)" }}>2.0</div>
            <div style={{ display: "flex", flexDirection: "column", marginLeft: 26, fontFamily: "Alfa", fontSize: 44, lineHeight: 1.05, color: INK, letterSpacing: 1 }}>
              <div style={{ display: "flex" }}>EAST INDIA</div>
              <div style={{ display: "flex" }}>PRE-WORLDS</div>
            </div>
          </div>

          <div style={{ display: "flex", marginTop: 6, fontFamily: "Fraunces", fontStyle: "italic", fontSize: 38, color: INK }}>
            From the East, to the world.
          </div>

          <div style={{ display: "flex", marginTop: 16, gap: 12 }}>
            {pill("ONLINE BPD", GREEN, "#ffffff")}
            {pill("OPEN · NOVICE · SCHOOLS", "#ffffff")}
          </div>
        </div>

        {/* ---------- right: taped, tilted poster ---------- */}
        <div style={{ position: "absolute", right: 78, top: 74, width: 392, height: 392, display: "flex", padding: 14, background: "#ffffff", transform: "rotate(6deg)", boxShadow: "0 30px 50px rgba(35,35,43,0.45), 14px 14px 0 rgba(35,35,43,0.9)", border: `3px solid ${INK}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} width={360} height={360} alt="" style={{ objectFit: "cover" }} />
        </div>
        <div style={{ position: "absolute", right: 450, top: 70, width: 104, height: 34, background: "rgba(255,191,70,0.92)", transform: "rotate(-38deg)", display: "flex", border: `2px solid ${INK}` }} />
        <div style={{ position: "absolute", right: 46, top: 440, width: 104, height: 34, background: "rgba(90,220,223,0.95)", transform: "rotate(-38deg)", display: "flex", border: `2px solid ${INK}` }} />

        {/* ---------- stickers ---------- */}
        {/* date burst */}
        <div style={{ position: "absolute", right: 14, top: 16, width: 180, height: 180, display: "flex", alignItems: "center", justifyContent: "center", transform: "rotate(10deg)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={uri(badgeSvg)} width={180} height={180} alt="" style={{ position: "absolute", left: 0, top: 0 }} />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontFamily: "Alfa", color: INK, lineHeight: 0.95 }}>
            <div style={{ display: "flex", fontSize: 21, letterSpacing: 2 }}>DEC</div>
            <div style={{ display: "flex", fontSize: 52, color: RUST }}>5–6</div>
            <div style={{ display: "flex", fontSize: 21, letterSpacing: 2 }}>2026</div>
          </div>
        </div>

        {/* registrations open */}
        <div style={{ position: "absolute", left: 706, top: 446, display: "flex", padding: "9px 22px", background: RUST, color: "#ffffff", fontFamily: "Alfa", fontSize: 29, letterSpacing: 1, border: "4px solid #ffffff", boxShadow: `7px 7px 0 ${INK}`, transform: "rotate(-7deg)" }}>
          REGISTRATIONS OPEN!
        </div>
        {/* IA/SA */}
        <div style={{ position: "absolute", right: 40, top: 534, display: "flex", padding: "7px 20px", background: AMBER, color: INK, fontFamily: "Alfa", fontSize: 27, border: `4px solid ${INK}`, boxShadow: `6px 6px 0 ${RUST}`, transform: "rotate(5deg)" }}>
          IA/SA OPEN
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Alfa", data: alfa, weight: 400, style: "normal" },
        { name: "DM", data: dm, weight: 700, style: "normal" },
        { name: "Fraunces", data: fraunces, weight: 600, style: "italic" },
      ],
    },
  );
}
