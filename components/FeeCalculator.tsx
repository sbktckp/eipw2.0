"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/config";
import ActionLink from "./ActionLink";
import AnimatedNumber from "./AnimatedNumber";

type Region = "india" | "intl";
const MAX = 40;

const regions: { id: Region; label: string }[] = [
  { id: "india", label: "India" },
  { id: "intl", label: "International" },
];

function Stepper({ label, hint, value, onChange }: { label: string; hint: string; value: number; onChange: (n: number) => void }) {
  return (
    <div className="step">
      <div>
        <b>{label}</b>
        <span>{hint}</span>
      </div>
      <div className="stepper">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= 0} onClick={() => onChange(value - 1)}>
          −
        </button>
        <output aria-live="polite">{value}</output>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= MAX} onClick={() => onChange(value + 1)}>
          +
        </button>
      </div>
    </div>
  );
}

export default function FeeCalculator() {
  const [region, setRegion] = useState<Region>("india");
  const [speakers, setSpeakers] = useState(2);
  const [judges, setJudges] = useState(1);

  const fee = siteConfig.fees[region];
  const people = speakers + judges;
  const total = people * fee.amount;
  const money = new Intl.NumberFormat(region === "india" ? "en-IN" : "en-US", {
    style: "currency",
    currency: fee.currency,
    maximumFractionDigits: 0,
  });

  return (
    <div className="calc" data-tilt>
      <p className="eyebrow">Fee calculator</p>
      <h3>What will it cost?</h3>
      <p className="calc-sub">Registration is per speaker and per judge. Pick your numbers.</p>

      <div className="seg" role="radiogroup" aria-label="Participant type">
        {regions.map((r) => (
          <button key={r.id} type="button" role="radio" aria-checked={region === r.id} onClick={() => setRegion(r.id)}>
            {r.label}
          </button>
        ))}
      </div>

      <Stepper label="Speakers" hint="Debaters on the floor" value={speakers} onChange={setSpeakers} />
      <Stepper label="Judges" hint="Adjudicators you bring" value={judges} onChange={setJudges} />

      <div className="total" aria-live="polite">
        <span className="total-label">Estimated total</span>
        <div className="total-num">
          <AnimatedNumber value={total} format={(n) => money.format(n)} />
        </div>
        <p className="total-sum">
          {people} {people === 1 ? "person" : "people"} × {money.format(fee.amount)}
        </p>
        <ActionLink kind="register" className="btn btn-amber">
          Register now <span aria-hidden="true">↗</span>
        </ActionLink>
      </div>
      <p className="calc-note">Final amounts are confirmed on the registration form.</p>
    </div>
  );
}
