"use client";

import type { ReactNode } from "react";
import { useUI } from "./UIProvider";

type Props = { className?: string; children: ReactNode; onClick?: () => void };

export default function ScheduleButton({ className, children, onClick }: Props) {
  const { openSchedule } = useUI();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openSchedule();
      }}
    >
      {children}
    </button>
  );
}
