"use client";

import type { ReactNode } from "react";
import { siteConfig, type LinkKey } from "@/lib/config";
import { useUI } from "./UIProvider";

type Props = { kind: LinkKey; className?: string; children: ReactNode; onClick?: () => void };

/** A link driven by siteConfig.links. Placeholder "#" links show a "coming soon" toast instead. */
export default function ActionLink({ kind, className, children, onClick }: Props) {
  const { say } = useUI();
  const url = siteConfig.links[kind];
  const ready = !!url && url !== "#";

  return (
    <a
      className={className}
      href={ready ? url : "#"}
      {...(ready ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => {
        if (!ready) {
          e.preventDefault();
          say("Link coming soon — stay tuned!");
        }
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
