"use client";

import { useEffect, useState } from "react";
import { site, telHref, whatsappHref } from "@/lib/site";
import { ChatIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

/** Floating WhatsApp + call buttons. Slide in after the hero so they don't compete with its CTAs. */
export function FloatingContact() {
  const [show, setShow] = useState(false);
  const [nudge, setNudge] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(scrollY > innerHeight * 0.6);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    const t = setTimeout(() => setNudge(true), 12000);
    const t2 = setTimeout(() => setNudge(false), 19000);
    return () => {
      removeEventListener("scroll", onScroll);
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div
      className={`fixed right-4 z-40 flex flex-col items-end gap-3 transition-all duration-700 ease-[var(--ease-out-expo)] sm:right-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
      style={{ bottom: "max(1.25rem, calc(env(safe-area-inset-bottom) + 0.75rem))" }}
    >
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp: ${site.phoneDisplay}`}
        className="group relative flex items-center"
        tabIndex={show ? 0 : -1}
      >
        <span
          className={`pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-2xl rounded-br-sm bg-white px-4 py-2.5 text-sm font-semibold text-ink-950 shadow-xl transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 ${
            nudge ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"
          }`}
        >
          <ChatIcon className="mr-1.5 inline h-4 w-4 -translate-y-px text-whatsapp" weight="fill" />Need a quick quote?
        </span>
        <span className="absolute inset-0 animate-ping-slow rounded-full bg-whatsapp" aria-hidden="true" />
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_30px_-6px_rgb(37_211_102/0.65)] transition duration-300 group-hover:scale-110 group-active:scale-95">
          <WhatsAppIcon className="h-7 w-7" />
        </span>
      </a>
      <a href={telHref} aria-label={`Call ${site.phoneDisplay}`} className="group relative flex items-center" tabIndex={show ? 0 : -1}>
        <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-ink-950 px-3.5 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
          Call {site.phoneDisplay}
        </span>
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-signal-400 text-ink-950 shadow-[0_10px_30px_-6px_rgb(255_214_10/0.7)] transition duration-300 group-hover:rotate-12 group-hover:scale-110 group-active:scale-95">
          <PhoneIcon className="h-6 w-6" />
        </span>
      </a>
    </div>
  );
}
