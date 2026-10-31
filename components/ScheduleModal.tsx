"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { pad2, siteConfig } from "@/lib/config";
import Wheel from "./Wheel";

type Props = { open: boolean; onClose: () => void };

type DayView = { num: string; day: string; date: string; items: { time: string; title: string; note?: string }[] | null };

const placeholderDays: DayView[] = [
  { num: "05", day: "Saturday", date: "5 December", items: null },
  { num: "06", day: "Sunday", date: "6 December", items: null },
];

const days: DayView[] = siteConfig.schedule.length
  ? siteConfig.schedule.map((d, i) => ({ num: d.num ?? pad2(i + 1), day: d.day, date: d.date ?? "", items: d.items }))
  : placeholderDays;

export default function ScheduleModal({ open, onClose }: Props) {
  const [active, setActive] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasSchedule = siteConfig.schedule.length > 0;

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
          <p className="eyebrow">5th – 6th December 2026 · Online</p>
          <h2 id="schedTitle">Schedule</h2>
          <p className="sch-sub">Two days of BPD, from the first round to the final.</p>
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

        <div className="sch-body" role="tabpanel" key={active}>
          {day.items ? (
            <ol className="tl">
              {day.items.map((it, i) => (
                <li key={it.time + it.title} style={{ "--i": i } as CSSProperties}>
                  <time>{it.time}</time>
                  <h4>{it.title}</h4>
                  {it.note && <p>{it.note}</p>}
                </li>
              ))}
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
            <p>Main times are in IST; GMT and GMT+8 are shown under each item.</p>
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
