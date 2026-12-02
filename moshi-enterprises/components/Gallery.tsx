"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Img } from "@/lib/services";
import { CaretLeftIcon, CaretRightIcon, CloseIcon, ZoomIcon } from "./Icons";

export type GalleryItem = Img & { label: string; tag: string; span?: string };

export function Gallery({ items, filters = true }: { items: GalleryItem[]; filters?: boolean }) {
  const tags = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.tag)))], [items]);
  const [tag, setTag] = useState("All");
  const shown = tag === "All" ? items : items.filter((i) => i.tag === tag);
  const [active, setActive] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((dir: number) => setActive((i) => (i === null ? i : (i + dir + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const current = active === null ? null : shown[active];

  return (
    <>
      {filters && (
        <div className="mb-8 flex flex-wrap gap-2" role="toolbar" aria-label="Filter photos">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                tag === t ? "bg-ink-950 text-signal-400" : "bg-white text-ink-700 ring-1 ring-ink-900/10 hover:ring-ink-900/40"
              }`}
            >
              {t}
              <span className="ml-1.5 font-mono text-[0.65rem] opacity-60">{t === "All" ? items.length : items.filter((i) => i.tag === t).length}</span>
            </button>
          ))}
        </div>
      )}

      <div key={tag} className="grid grid-flow-dense auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:gap-4 lg:auto-rows-[220px] lg:grid-cols-4">
        {shown.map((item, i) => (
          <button
            key={item.src + item.label}
            type="button"
            onClick={(e) => {
              lastFocus.current = e.currentTarget;
              setActive(i);
            }}
            data-cursor="View"
            className={`group relative [animation:pop_0.7s_var(--ease-out-expo)_both] ${tag === "All" ? item.span ?? "" : ""}`}
            style={{ animationDelay: `${(i % 8) * 60}ms` }}
            aria-label={`View photo: ${item.label}`}
          >
            <span data-tilt className="relative block h-full w-full overflow-hidden rounded-2xl bg-ink-800 shadow-[0_20px_40px_-24px_rgb(14_17_22/0.6)]">
              <Image
                src={item.src}
                alt={item.alt}
                width={item.w}
                height={item.h}
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="h-full w-full scale-[1.02] object-cover transition duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-110"
              />
              {/* glare follows the pointer */}
              <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgb(255_255_255/0.28),transparent_45%)]" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-left sm:p-4">
                <span>
                  <span className="block font-mono text-[0.58rem] uppercase tracking-[0.18em] text-signal-400">{item.tag}</span>
                  <span className="mt-0.5 block text-[0.8rem] font-semibold leading-tight text-white sm:text-sm">{item.label}</span>
                </span>
                <span className="hidden h-9 w-9 shrink-0 scale-75 place-items-center rounded-full bg-signal-400 text-ink-950 opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100 sm:grid">
                  <ZoomIcon className="h-4 w-4" />
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.label}
          className="fixed inset-0 z-[90] flex flex-col bg-ink-950/95 backdrop-blur-md [animation:fade-up_0.4s_var(--ease-out-expo)_both]"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-6" style={{ paddingTop: "max(1rem, env(safe-area-inset-top))" }}>
            <p className="font-mono text-sm text-white/60">
              {String(active! + 1).padStart(2, "0")} / {String(shown.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:rotate-90 hover:bg-signal-400 hover:text-ink-950"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.w}
              height={current.h}
              onClick={(e) => e.stopPropagation()}
              className="max-h-full w-auto max-w-full rounded-2xl object-contain shadow-2xl [animation:pop_0.5s_var(--ease-out-expo)_both] sm:min-h-[55vh]"
            />
            {(["prev", "next"] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
                onClick={(e) => {
                  e.stopPropagation();
                  step(dir === "prev" ? -1 : 1);
                }}
                className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-signal-400 hover:text-ink-950 sm:grid ${
                  dir === "prev" ? "left-5" : "right-5"
                }`}
              >
                {dir === "prev" ? <CaretLeftIcon className="h-5 w-5" /> : <CaretRightIcon className="h-5 w-5" />}
              </button>
            ))}
          </div>
          <p className="px-4 pt-5 text-center text-base font-semibold text-white" style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}>
            {current.label}
            <span className="mt-1 block text-xs font-normal text-white/50 sm:hidden">Swipe to browse</span>
          </p>
        </div>
      )}
    </>
  );
}
