"use client";

import { useEffect, useState } from "react";
import ActionLink from "./ActionLink";
import ScheduleButton from "./ScheduleButton";

/** Thumb-reach action bar for phones; appears once the hero has scrolled away. */
export default function MobileDock() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`dock${show ? " show" : ""}`} role="toolbar" aria-label="Quick actions" inert={!show}>
      <ActionLink kind="register" className="dk dk-reg">
        Reg
      </ActionLink>
      <a href="#join" className="dk dk-ia">
        Ways in
      </a>
      <ScheduleButton className="dk dk-sch">Schedule</ScheduleButton>
    </div>
  );
}
