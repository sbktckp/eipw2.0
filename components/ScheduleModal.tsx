"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { pad2, siteConfig, type ScheduleItem, type ScheduleKind } from "@/lib/config";
import Wheel from "./Wheel";

type Props = { open: boolean; onClose: () => void };
type Zone = "ist" | "gmt" | "sgt";
type DayView = { num: string; day: string; date: string; items: ScheduleItem[] | null };

const ZONES: { id: Zone; label: string; long: string }[] = [
  { id: "ist", label: "IST", long: "India · GMT+5:30" },
  { id: "gmt", label: "GMT", long: "UTC · GMT+0" },
  { id: "sgt", label: "GMT+8", long: "Singapore / China · GMT+8" },
];

const KIND_LABEL: Record<ScheduleKind, string> = {
  checkin: "Check-in",
  draws: "Draw & motion",
  round: "Round",
  break: "Break",
  ceremony: "Ceremony",
};

const placeholderDays: DayView[] = [
  { num: "05", day: "Saturday", date: "5 December", items: null },
  { num: "06", day: "Sunday", date: "6 December", items: null },
];

const days: DayView[] = siteConfig.schedule.length
  ? siteConfig.schedule.map((d, i) => ({ num: d.num ?? pad2(i + 1), day: d.day, date: d.date ?? "", items: d.items }))
  : placeholderDays;

const ZONE_KEY = "eipw-sched-zone";

export default function ScheduleModal({ open, onClose }: Props) {
  const [active, setActive] = useState(0);
  const [zone, setZone] = useState<Zone>(() => {
    try {
      const z = localStorage.getItem(ZONE_KEY);
      return z === "gmt" || z === "sgt" || z === "ist" ? z : "ist";
    } catch {
      return "ist";
    }
  });
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasSchedule = siteConfig.schedule.length > 0;

  const pickZone = (z: Zone) => {
    setZone(z);
    try {
      localStorage.setItem(ZONE_KEY, z);
    } catch {
      /* storage unavailable: the choice just won't persist */
    }
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;
  const day = days[active];
  const zoneInfo = ZONES.find((z) => z.id === zone)!;
  const items = day.items;
  const rounds = items?.filter((i) => i.kind === "round").length ?? 0;
  const first = items?.[0]?.times[zone].split(" – ")[0];
  const lastTime = items?.[items.length - 1]?.times[zone];
  const last = lastTime ? lastTime.split(" – ").pop() : undefined;

  return (
    <div
      className="modal sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedTitle"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-card sch-card">
        <button ref={closeRef} className="modal-x" onClick={onClose} aria-label="Close schedule">
          ×
        </button>

        <div className="sch-hero">
          <Wheel className="sch-wheel" />
          <p className="eyebrow">4th – 6th December 2026 · Online</p>
          <h2 id="schedTitle">Schedule</h2>
          <p className="sch-sub">Briefings, five prelim rounds, the break and the knockouts.</p>
        </div>

        <div className="sch-tabs" role="tablist" aria-label="Choose a day">
          {days.map((d, i) => (
            <button
              key={d.num}
              role="tab"
              type="button"
              className="sch-tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
            >
              <b>{d.num}</b>
              <span>
                {d.day}
                <small>{d.date}</small>
              </span>
            </button>
          ))}
        </div>

        {hasSchedule && (
          <div className="sch-tools">
            <div className="zones" role="radiogroup" aria-label="Timezone">
              {ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  role="radio"
                  aria-checked={z.id === zone}
                  className="zone"
                  onClick={() => pickZone(z.id)}
                >
                  {z.label}
                </button>
              ))}
            </div>
            <p className="zone-note">{zoneInfo.long}</p>
          </div>
        )}

        {items && (
          <ul className="sch-sum" aria-label="Day summary">
            <li>
              <b>{first}</b>
              <span>Starts</span>
            </li>
            <li>
              <b>{rounds || "–"}</b>
              <span>{rounds === 1 ? "Round" : "Rounds"}</span>
            </li>
            <li>
              <b>{last}</b>
              <span>Ends</span>
            </li>
          </ul>
        )}

        <div className="sch-body" role="tabpanel" key={active}>
          {items ? (
            <ol className="tl ev-list">
              {items.map((it, i) => {
                const [start, end] = it.times[zone].split(" – ");
                return (
                  <li key={it.title + it.times.ist} data-kind={it.kind} style={{ "--i": i } as CSSProperties}>
                    <div className="ev-time">
                      <time>{start}</time>
                      {end && <small>to {end}</small>}
                    </div>
                    <div className="ev-main">
                      <h4>{it.title}</h4>
                      <span className="ev-tag">
                        {KIND_LABEL[it.kind]}
                        {it.closed ? " · Closed" : ""}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          ) : (
            <ol className="tl ghost" aria-hidden="true">
              {[70, 54, 62, 48].map((w) => (
                <li key={w}>
                  <i className="bar" style={{ width: 90 }} />
                  <i className="bar tall" style={{ width: `${w}%` }} />
                  <i className="bar" style={{ width: `${w - 18}%` }} />
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="sch-foot">
          {hasSchedule ? (
            <p>
              Showing times in <b>{zoneInfo.label}</b>. Switch zones above.
            </p>
          ) : (
            <>
              <p>
                <b>Rounds &amp; timings drop soon.</b> Follow Kronicle to catch the schedule first.
              </p>
              <a className="btn btn-rust" href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer">
                Follow <span aria-hidden="true">↗</span>
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
