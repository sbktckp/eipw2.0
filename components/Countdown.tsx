"use client";

import { useEffect, useState } from "react";
import { pad2, siteConfig } from "@/lib/config";

const target = new Date(siteConfig.eventStart).getTime();

export default function Countdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(target - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (left !== null && left <= 0) {
    return (
      <div className="countdown live">
        <span className="live-msg">EIPW 2.0 is live! 🎉</span>
      </div>
    );
  }

  const v = left ?? 0;
  const parts: [string, string][] = [
    [pad2(Math.floor(v / 864e5)), "Days"],
    [pad2(Math.floor(v / 36e5) % 24), "Hours"],
    [pad2(Math.floor(v / 6e4) % 60), "Mins"],
    [pad2(Math.floor(v / 1e3) % 60), "Secs"],
  ];

  return (
    <div className="countdown" role="timer" aria-label="Time until EIPW 2.0 begins">
      {parts.map(([n, label]) => (
        <div key={label}>
          <b key={n} className="tick">
            {n}
          </b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
