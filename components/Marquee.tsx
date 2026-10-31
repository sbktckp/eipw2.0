const items = ["BPD", "Open · Novice · Schools", "Online", "5–6 December 2026", "From the East, to the world"];

export default function Marquee() {
  // Two identical halves so the -50% translate loops seamlessly.
  const half = items.flatMap((t) => [<span key={t}>{t}</span>, <i key={t + "-s"}>✦</i>]);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <div className="marquee-half">{half}</div>
        <div className="marquee-half">{half}</div>
      </div>
    </div>
  );
}
