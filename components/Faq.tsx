"use client";

import { useState } from "react";
import { digits, pad2, siteConfig, type FaqCategory } from "@/lib/config";
import Reveal from "./Reveal";

type Filter = "All" | FaqCategory;
const filters: Filter[] = ["All", "Basics", "Registration", "Rules"];

export default function Faq() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<string | null>(siteConfig.faqs[0].q);

  const items = siteConfig.faqs.filter((f) => filter === "All" || f.cat === filter);
  const lead = siteConfig.contacts[0];
  const count = (f: Filter) => (f === "All" ? siteConfig.faqs.length : siteConfig.faqs.filter((x) => x.cat === f).length);

  return (
    <section className="section faq" id="faq">
      <div className="wrap faq-grid">
        <aside className="faq-side">
          <Reveal>
            <p className="eyebrow">04 / FAQ</p>
            <h2>
              Quick <em>answers.</em>
            </h2>
            <p className="faq-lede">Everything people usually ask before registering. Tap a question to open it.</p>
          </Reveal>

          <Reveal className="faq-chips" delay={80}>
            <div role="tablist" aria-label="Filter questions">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  className="fchip"
                  onClick={() => {
                    setFilter(f);
                    setOpen(null);
                  }}
                >
                  {f}
                  <small>{count(f)}</small>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="faq-help" delay={140}>
            <span className="help-q" aria-hidden="true">
              ?
            </span>
            <h3>Still curious?</h3>
            <p>Ask {lead.name}, our convenor. Replies are one message away.</p>
            <a
              className="btn btn-wa"
              href={`https://wa.me/${digits(lead.phone)}?text=${encodeURIComponent("Hi! I have a question about EIPW 2.0.")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp {lead.name}
            </a>
          </Reveal>
        </aside>

        <ol className="faq-list">
          {items.map((f, i) => {
            const isOpen = open === f.q;
            const id = `faq-${i}`;
            return (
              <li key={f.q} className={isOpen ? "open" : undefined}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-btn`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-panel`}
                    onClick={() => setOpen(isOpen ? null : f.q)}
                  >
                    <span className="fq-n">{pad2(i + 1)}</span>
                    <span className="fq-q">{f.q}</span>
                    <span className="fq-ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="fq-panel" id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`}>
                  <div>
                    <p>{f.a}</p>
                    <span className="fq-tag">{f.cat}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
