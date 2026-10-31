"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/config";
import { fireConfetti } from "@/lib/confetti";
import { useUI } from "./UIProvider";

const TITLE = "EIPW 2.0 · East India Pre-Worlds";
const DETAILS = "Online BPD tournament by Kronicle, KIIT. Open, Novice and Schools. Zoom and Discord.";
const LOCATION = "Online (Zoom and Discord)";

const { start, endExclusive } = siteConfig.eventDates;

const googleUrl =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent(TITLE)}&dates=${start}/${endExclusive}` +
  `&details=${encodeURIComponent(DETAILS)}&location=${encodeURIComponent(LOCATION)}`;

function buildIcs() {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kronicle KIIT//EIPW 2.0//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:eipw-2-2026@kronicle",
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${endExclusive}`,
    `SUMMARY:${TITLE}`,
    `DESCRIPTION:${DETAILS}`,
    `LOCATION:${LOCATION}`,
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    "DESCRIPTION:EIPW 2.0 starts tomorrow",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export default function SaveTheDate() {
  const { say } = useUI();
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    setDays(Math.max(0, Math.ceil((new Date(siteConfig.eventStart).getTime() - Date.now()) / 864e5)));
  }, []);

  const burst = (e: { clientX: number; clientY: number }) => fireConfetti({ x: e.clientX, y: e.clientY, count: 70 });

  const downloadIcs = (e: React.MouseEvent) => {
    const blob = new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "EIPW-2.0.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    burst(e);
    say("Saved! A reminder fires a day before.");
  };

  const share = async (e: React.MouseEvent) => {
    const data = { title: TITLE, text: "Join me at EIPW 2.0 — 5th–6th December 2026, online BPD!", url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(data);
      } else {
        await navigator.clipboard.writeText(data.url);
        say("Link copied — send it to your team!");
      }
      burst(e);
    } catch {
      /* share sheet dismissed */
    }
  };

  return (
    <div className="std" data-tilt>
      <div className="std-cal" aria-hidden="true">
        <span>Dec</span>
        <b>05–06</b>
        <i>2026</i>
      </div>
      <p className="eyebrow light">Save the date</p>
      <h3>Don’t miss it.</h3>
      <p className="std-sub">Add EIPW 2.0 to your calendar. We’ll nudge you a day before.</p>
      {days !== null && days > 0 && (
        <p className="std-days">
          <b>{days}</b>
          <span>days to go</span>
        </p>
      )}
      <div className="std-acts">
        <a className="btn btn-amber" href={googleUrl} target="_blank" rel="noopener noreferrer" onClick={burst}>
          Google Calendar <span aria-hidden="true">↗</span>
        </a>
        <button type="button" className="btn btn-ghost-light" onClick={downloadIcs}>
          Apple / Outlook (.ics)
        </button>
        <button type="button" className="btn btn-ghost-light" onClick={share}>
          Share with your team
        </button>
      </div>
    </div>
  );
}
