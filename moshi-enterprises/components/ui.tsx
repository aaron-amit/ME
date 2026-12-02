import type { ReactNode } from "react";
import { ArrowUpRightIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { site, telHref, whatsappHref } from "@/lib/site";

export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export function WhatsAppButton({
  message,
  children = "WhatsApp us",
  className = "",
}: {
  message?: string;
  children?: string;
  className?: string;
}) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-magnetic
      className={`sheen group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-signal-400 pl-2 pr-6 text-[0.95rem] font-semibold text-ink-950 shadow-[0_16px_40px_-14px_rgb(255_214_10/0.9)] transition-shadow duration-300 hover:shadow-[0_20px_50px_-12px_rgb(255_214_10/1)] ${className}`}
    >
      <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-950 text-signal-400 transition-transform duration-500 group-hover:rotate-[-12deg]">
        <WhatsAppIcon className="h-5 w-5" />
      </span>
      <Roll>{children}</Roll>
    </a>
  );
}

export function CallButton({ tone = "dark", label }: { tone?: "dark" | "light"; label?: string }) {
  return (
    <a
      href={telHref}
      data-magnetic
      className={`group inline-flex h-14 items-center justify-center gap-3 rounded-full border pl-2 pr-6 text-[0.95rem] font-semibold transition-colors duration-300 ${
        tone === "dark"
          ? "border-white/20 bg-white/[0.04] text-white backdrop-blur hover:border-signal-400/70"
          : "border-ink-900/15 bg-white text-ink-900 hover:border-ink-900/40"
      }`}
    >
      <span
        className={`grid h-10 w-10 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-12 ${
          tone === "dark" ? "bg-white/10 text-signal-400" : "bg-ink-950 text-signal-400"
        }`}
      >
        <PhoneIcon className="h-4 w-4" />
      </span>
      <Roll>{label ?? `Call ${site.phoneDisplay}`}</Roll>
    </a>
  );
}

export function Eyebrow({ children, tone = "dark", index }: { children: ReactNode; tone?: "dark" | "light"; index?: string }) {
  return (
    <p
      className={`inline-flex items-center gap-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.24em] ${
        tone === "light" ? "text-white/60" : "text-ink-500"
      }`}
    >
      {index && (
        <span className={`rounded-full px-2 py-0.5 ${tone === "light" ? "bg-signal-400 text-ink-950" : "bg-ink-950 text-signal-400"}`}>
          {index}
        </span>
      )}
      {children}
    </p>
  );
}

export function TextLink({ href, children, external = false }: { href: string; children: string; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex items-center gap-2 font-semibold"
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">
        {children}
      </span>
      <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
