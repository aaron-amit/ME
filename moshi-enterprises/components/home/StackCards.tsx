"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Sticky card stack: each card pins near the top and gently recedes (scale + dim)
 * as the next card slides over it. Cards are server-rendered children.
 */
export function StackCards({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(ref.current!.querySelectorAll<HTMLElement>("[data-stack-card]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        const inner = card.firstElementChild as HTMLElement | null;
        if (!inner) return;
        if (!next) {
          inner.style.transform = "";
          inner.style.filter = "";
          return;
        }
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const overlap = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
        inner.style.transform = `scale(${1 - overlap * 0.07}) translateY(${-overlap * 14}px)`;
        inner.style.filter = `brightness(${1 - overlap * 0.35})`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      {children}
    </div>
  );
}
