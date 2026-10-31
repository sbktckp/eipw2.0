"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Lightbox from "./Lightbox";
import ScheduleModal from "./ScheduleModal";

type UI = {
  openSchedule: () => void;
  openLightbox: (src: string, alt?: string) => void;
  say: (message: string) => void;
};

const UIContext = createContext<UI | null>(null);

export function useUI(): UI {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}

export default function UIProvider({ children }: { children: ReactNode }) {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const say = useCallback((message: string) => {
    setToast(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const openSchedule = useCallback(() => setScheduleOpen(true), []);
  const openLightbox = useCallback((src: string, alt = "") => setLightbox({ src, alt }), []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", scheduleOpen || !!lightbox);
    return () => document.body.classList.remove("modal-open");
  }, [scheduleOpen, lightbox]);

  return (
    <UIContext.Provider value={{ openSchedule, openLightbox, say }}>
      {children}
      <ScheduleModal open={scheduleOpen} onClose={() => setScheduleOpen(false)} />
      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </UIContext.Provider>
  );
}
