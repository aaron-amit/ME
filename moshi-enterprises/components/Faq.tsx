"use client";

import { useState, type CSSProperties } from "react";
import { PlusIcon } from "./Icons";
import type { Faq as FaqItem } from "@/lib/services";

/** Accordion. Answers stay in the DOM (collapsed via grid rows) so they're crawlable. */
export function Faq({ items, tone = "light" }: { items: FaqItem[]; tone?: "light" | "dark" }) {
  const [open, setOpen] = useState<number | null>(0);
  const dark = tone === "dark";
  return (
    <div className={`divide-y ${dark ? "divide-white/10 border-y border-white/10" : "divide-ink-900/10 border-y border-ink-900/10"}`}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} data-reveal style={{ "--d": `${i * 60}ms` } as CSSProperties}>
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-controls={`faq-a-${i}`}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold transition-colors sm:text-xl ${
                  dark ? "text-white hover:text-signal-400" : "text-ink-950 hover:text-ink-600"
                }`}
              >
                {f.q}
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-500 ease-[var(--ease-out-expo)] ${
                    isOpen ? "rotate-[135deg] bg-signal-400 text-ink-950" : dark ? "bg-white/10 text-white" : "bg-ink-950 text-white"
                  }`}
                >
                  <PlusIcon className="h-5 w-5" />
                </span>
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} data-open={isOpen} className="acc">
              <div>
                <p className={`max-w-3xl pb-6 pr-14 leading-relaxed ${dark ? "text-white/65" : "text-ink-600"}`}>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
