"use client";

import { useEffect, useState } from "react";

/**
 * A yellow "slot" whose word rolls vertically. The slot is sized to the longest word,
 * so the line never reflows. First word is server-rendered for SEO / no-JS.
 */
export function RotatingWord({ words, interval = 2200 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));

  return (
    <span className="relative inline-grid overflow-hidden rounded-[0.18em] bg-signal-400 px-[0.16em] pb-[0.1em] align-baseline text-ink-950">
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {longest}
      </span>
      <span aria-hidden="true" key={i} className="col-start-1 row-start-1 text-center [animation:word-swap-in_0.7s_var(--ease-out-expo)_both]">
        {words[i]}
      </span>
    </span>
  );
}
