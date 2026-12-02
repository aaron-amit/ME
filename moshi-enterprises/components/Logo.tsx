import { useId } from "react";

/**
 * Refreshed mark: a signal-yellow shield whose inner lattice is the net itself.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  const id = `lm${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
      <path d="M24 3.5 7 9.6v12.1c0 10.1 7 18.3 17 22.8 10-4.5 17-12.7 17-22.8V9.6L24 3.5Z" fill="#FFD60A" />
      <clipPath id={id}>
        <path d="M24 9.2 12 13.6v8.6c0 7.3 5 13.3 12 16.7 7-3.4 12-9.4 12-16.7v-8.6L24 9.2Z" />
      </clipPath>
      <path d="M24 9.2 12 13.6v8.6c0 7.3 5 13.3 12 16.7 7-3.4 12-9.4 12-16.7v-8.6L24 9.2Z" fill="#0E1116" />
      <g clipPath={`url(#${id})`} stroke="#FFD60A" strokeWidth="1.3" opacity="0.9">
        <path d="M2 18 26 42M2 10l32 32M6 6l34 34M14 4l30 30M22 2l24 24" />
        <path d="M46 18 22 42M46 10 14 42M42 6 8 40M34 4 4 34M26 2 2 26" />
      </g>
    </svg>
  );
}

export function Logo({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const sub = tone === "light" ? "text-white/60" : "text-ink-600";
  const main = tone === "light" ? "text-white" : "text-ink-950";
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-10 w-10 shrink-0 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:rotate-[-8deg] group-hover:scale-110" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.32rem] font-extrabold tracking-[-0.01em] ${main}`}>
          moshi<span className="text-signal-400">.</span>
        </span>
        <span className={`mt-1 font-mono text-[0.56rem] font-medium uppercase tracking-[0.34em] ${sub}`}>Enterprises</span>
      </span>
    </span>
  );
}
