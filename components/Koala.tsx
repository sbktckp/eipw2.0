"use client";

import { fireConfetti } from "@/lib/confetti";

/** Tap the koala for a little rain of koalas. */
export default function Koala() {
  return (
    <button
      type="button"
      className="koala"
      aria-label="Make it rain koalas"
      title="Tap me!"
      onClick={() => fireConfetti({ emoji: "🐨", rain: true, count: 34 })}
    >
      🐨
    </button>
  );
}
