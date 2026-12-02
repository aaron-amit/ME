"use client";

import { useState, type FormEvent } from "react";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "./Icons";
import { services } from "@/lib/services";
import { site, whatsappHref } from "@/lib/site";

/**
 * No backend needed (static site): the form composes a tidy WhatsApp message
 * and opens the chat with everything pre-filled.
 */
export function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (name: string) => setPicked((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hi ${site.name}, I'd like a quote.`,
      `Name: ${f.get("name")}`,
      f.get("locality") ? `Area: ${f.get("locality")}` : "",
      picked.length ? `Interested in: ${picked.join(", ")}` : "",
      f.get("details") ? `Details: ${f.get("details")}` : "",
    ].filter(Boolean);
    window.open(whatsappHref(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const field =
    "peer w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 pb-3 pt-6 text-white outline-none transition focus:border-signal-400 focus:bg-white/[0.07] placeholder-shown:pt-4 placeholder-shown:pb-4";
  const label =
    "pointer-events-none absolute left-4 top-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-signal-400 transition-all";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="relative block">
          <input name="name" required autoComplete="name" placeholder=" " className={field} />
          <span className={label}>Your name *</span>
        </label>
        <label className="relative block">
          <input name="locality" autoComplete="address-level2" placeholder=" " className={field} />
          <span className={label}>Area / locality</span>
        </label>
      </div>

      <fieldset>
        <legend className="mb-2.5 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/50">I&apos;m interested in</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => {
            const on = picked.includes(s.name);
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.name)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                  on ? "border-signal-400 bg-signal-400 text-ink-950" : "border-white/15 text-white/80 hover:border-white/40"
                }`}
              >
                <span className={`grid transition-all duration-300 ${on ? "w-3.5 opacity-100" : "w-0 opacity-0"}`}>
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                {s.name}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="relative block">
        <textarea name="details" rows={3} placeholder=" " className={`${field} resize-none`} />
        <span className={label}>Tell us about the space (optional)</span>
      </label>

      <button
        type="submit"
        data-magnetic
        className="sheen group mt-1 inline-flex h-14 items-center justify-center gap-3 rounded-full bg-signal-400 px-7 font-semibold text-ink-950 shadow-[0_16px_40px_-14px_rgb(255_214_10/0.9)]"
      >
        <WhatsAppIcon className="h-5 w-5" />
        {sent ? "Opened WhatsApp — send it there" : "Send enquiry on WhatsApp"}
        <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
      <p className="text-xs text-white/40">Opens WhatsApp with your details filled in. Nothing is stored on this website.</p>
    </form>
  );
}
