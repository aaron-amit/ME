"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * One lightweight engine for every site-wide motion behaviour, using event delegation
 * instead of a component per element:
 *  - [data-reveal] / .marker   → adds .is-visible when scrolled into view
 *  - [data-scrub]              → sets --p (0→1) as the element scrolls through the viewport
 *  - [data-parallax="0.2"]     → vertical parallax by speed factor
 *  - [data-magnetic]           → element drifts toward the pointer
 *  - [data-tilt]               → 3D tilt toward the pointer
 *  - custom cursor ring + top scroll-progress bar
 * Everything is skipped for prefers-reduced-motion except reveals (which then show instantly).
 */
export function MotionRoot() {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // Reveal on scroll (re-scanned per route + for nodes added later, e.g. gallery filters)
  useEffect(() => {
    const sel = "[data-reveal], .marker";
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.1 }
    );
    const watch = (root: ParentNode) =>
      root.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        if (!el.classList.contains("is-visible")) io.observe(el);
      });
    watch(document);
    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches(sel)) io.observe(n);
            watch(n);
          }
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  // Scroll-linked effects: progress bar, scrub text, parallax
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    const parallax = reduce ? [] : Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      for (const el of scrubs) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (r.height + vh * 0.35)));
        el.style.setProperty("--p", reduce ? "1" : p.toFixed(3));
      }
      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const speed = parseFloat(el.dataset.parallax || "0.15");
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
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
  }, [pathname]);

  // Pointer effects: cursor, magnetic, tilt (fine pointers only)
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;
    let mx = innerWidth / 2,
      my = innerHeight / 2,
      rx = mx,
      ry = my,
      raf = 0,
      shown = false;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const reset = (el: HTMLElement | null) => {
      if (el) el.style.transform = "";
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        document.documentElement.classList.add("has-cursor");
      }
      const t = e.target as Element;

      const interactive = t.closest<HTMLElement>("a, button, [data-cursor], input, select, textarea, label");
      const text = interactive?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor || "";
      ring.dataset.state = interactive ? (text ? "label" : "hover") : "";
      label.textContent = text;

      const m = t.closest<HTMLElement>("[data-magnetic]");
      if (m !== magnet) {
        reset(magnet);
        magnet = m;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        m.style.transform = `translate3d(${dx * 0.22}px, ${dy * 0.32}px, 0)`;
      }

      const tl = t.closest<HTMLElement>("[data-tilt]");
      if (tl !== tilt) {
        reset(tilt);
        tilt = tl;
      }
      if (tl) {
        const r = tl.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tl.style.transform = `perspective(900px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg)`;
        tl.style.setProperty("--mx", `${((px + 0.5) * 100).toFixed(1)}%`);
        tl.style.setProperty("--my", `${((py + 0.5) * 100).toFixed(1)}%`);
      }
    };
    const onLeave = () => {
      shown = false;
      document.documentElement.classList.remove("has-cursor");
    };
    const onDown = () => (ring.dataset.down = "1");
    const onUp = () => delete ring.dataset.down;

    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("pointerdown", onDown);
    addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("pointerdown", onDown);
      removeEventListener("pointerup", onUp);
      reset(magnet);
      reset(tilt);
    };
  }, []);

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]" aria-hidden="true">
        <div ref={barRef} className="h-full origin-left scale-x-0 bg-signal-400 shadow-[0_0_12px_rgb(255_214_10/0.7)]" />
      </div>
      <div aria-hidden="true" className="cursor-layer pointer-events-none fixed inset-0 z-[80] hidden">
        <div ref={ringRef} className="cursor-ring absolute left-0 top-0">
          <div className="cursor-ring-inner">
            <span ref={labelRef} className="cursor-label" />
          </div>
        </div>
        <div ref={dotRef} className="absolute left-0 top-0 -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-signal-400 mix-blend-difference" />
      </div>
    </>
  );
}
