"use client";

import { useState, type ReactNode } from "react";

/** Problem → fix card. Flips on hover (desktop) or tap (touch). */
export function FlipCard({ front, back, className = "" }: { front: ReactNode; back: ReactNode; className?: string }) {
  const [on, setOn] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => setOn((v) => !v)}
      data-cursor="Flip"
      className={`flip group block w-full text-left ${className}`}
    >
      <span className="flip-inner relative grid h-full">
        <span className="flip-face col-start-1 row-start-1 block">{front}</span>
        <span className="flip-face flip-back col-start-1 row-start-1 block">{back}</span>
      </span>
    </button>
  );
}
