"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRightIcon } from "./Icons";
import type { Service } from "@/lib/services";

/** Big service rows; on desktop a preview image trails the cursor while hovering a row. */
export function HoverList({ items }: { items: Service[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.14;
      cy += (y - cy) * 0.14;
      const rot = Math.max(-10, Math.min(10, (x - cx) * 0.06));
      if (previewRef.current) previewRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${rot}deg)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative" onPointerLeave={() => setHover(null)}>
      <ul className="border-t border-ink-900/15">
        {items.map((s, i) => (
          <li key={s.slug} data-reveal style={{ "--d": `${i * 80}ms` } as CSSProperties} onPointerEnter={() => setHover(i)}>
            <Link
              href={`/services/${s.slug}/`}
              data-cursor="Open"
              className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-4 overflow-hidden border-b border-ink-900/15 py-7 sm:gap-8 sm:py-10"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink-950 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100" />
              <span className="relative font-mono text-sm text-ink-400 transition-colors group-hover:text-signal-400 sm:pl-4">0{i + 1}</span>
              <span className="relative">
                <span className="block font-display text-3xl font-extrabold tracking-[-0.03em] text-ink-950 transition-all duration-500 group-hover:translate-x-3 group-hover:text-white sm:text-6xl">
                  {s.name}
                </span>
                <span className="mt-2 block text-sm text-ink-600 transition-colors group-hover:text-white/60 sm:text-base">{s.promise}</span>
              </span>
              <span className="relative grid h-12 w-12 place-items-center rounded-full border border-ink-900/15 text-ink-950 transition-all duration-500 group-hover:rotate-45 group-hover:border-signal-400 group-hover:bg-signal-400 sm:mr-4 sm:h-16 sm:w-16">
                <ArrowUpRightIcon className="h-5 w-5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Cursor-trailing preview (fine pointers only) */}
      <div ref={previewRef} className="pointer-events-none fixed left-0 top-0 z-30 hidden [@media(pointer:fine)]:block" aria-hidden="true">
        <div
          className={`relative -ml-36 -mt-28 h-56 w-72 overflow-hidden rounded-2xl bg-ink-800 shadow-2xl transition-all duration-500 ease-[var(--ease-out-expo)] ${
            hover === null ? "scale-50 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          {items.map((s, i) => (
            <Image
              key={s.slug}
              src={s.image.src}
              alt=""
              width={s.image.w}
              height={s.image.h}
              sizes="288px"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ${hover === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
