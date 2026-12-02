"use client";

import { useEffect, useRef, useState } from "react";

const N = 13;

/** Invisible grill you can "pluck": sweep across the cables and they vibrate under tension. */
export function GrillStrings() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [plucked, setPlucked] = useState(false);

  useEffect(() => {
    const svg = svgRef.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off = new Float32Array(N);
    const vel = new Float32Array(N);
    const xs = Array.from({ length: N }, (_, i) => 40 + (i * 320) / (N - 1));
    const TOP = 34, BOT = 446, MID = (TOP + BOT) / 2;
    let prev: { x: number; y: number } | null = null;
    let raf = 0, running = false;

    const render = () => {
      for (let i = 0; i < N; i++) {
        const p = pathRefs.current[i];
        if (!p) continue;
        p.setAttribute("d", `M${xs[i]} ${TOP}Q${xs[i] + off[i] * 2} ${MID} ${xs[i]} ${BOT}`);
        const glow = Math.min(1, Math.abs(off[i]) / 8);
        p.style.stroke = glow > 0.08 ? `rgb(${255} ${Math.round(255 - glow * 41)} ${Math.round(255 - glow * 245)})` : "";
      }
    };
    const tick = () => {
      let energy = 0;
      for (let i = 0; i < N; i++) {
        vel[i] += -off[i] * 0.32;
        vel[i] *= 0.93;
        off[i] += vel[i];
        energy += Math.abs(off[i]) + Math.abs(vel[i]);
      }
      render();
      if (energy > 0.05) raf = requestAnimationFrame(tick);
      else {
        off.fill(0);
        vel.fill(0);
        render();
        running = false;
      }
    };
    const kick = () => {
      if (!running && !reduce) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const toLocal = (e: PointerEvent) => {
      const pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const m = svg.getScreenCTM();
      return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 };
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e);
      if (prev && p.y > TOP && p.y < BOT) {
        const lo = Math.min(prev.x, p.x), hi = Math.max(prev.x, p.x);
        const speed = p.x - prev.x;
        for (let i = 0; i < N; i++) {
          if (xs[i] >= lo && xs[i] <= hi) {
            // pluck strength scales with sweep speed and is strongest mid-cable
            const mid = 1 - Math.abs(p.y - MID) / (MID - TOP);
            vel[i] += Math.max(-9, Math.min(9, speed * 0.9)) * (0.4 + mid * 0.6);
            setPlucked(true);
          }
        }
        kick();
      }
      prev = { x: p.x, y: p.y };
    };
    const onLeave = () => (prev = null);
    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);
    svg.addEventListener("pointercancel", onLeave);

    // Demo strum when it first scrolls into view
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || reduce) return;
        io.disconnect();
        xs.forEach((_, i) => setTimeout(() => {
          vel[i] += 6;
          kick();
        }, 400 + i * 55));
      },
      { threshold: 0.6 }
    );
    io.observe(svg);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
      svg.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return (
    <div className="relative" data-cursor="Pluck">
      <svg ref={svgRef} viewBox="0 0 400 480" className="relative block h-auto w-full touch-pan-y" role="img" aria-label="Interactive invisible grill: slim steel cables held under tension between two rails">
        <defs>
          <linearGradient id="gs-steel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#9aa3b2" />
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#9aa3b2" />
          </linearGradient>
        </defs>
        {/* rails */}
        <rect x="14" y="18" width="372" height="16" rx="4" fill="#0e1116" stroke="#3a414f" />
        <rect x="14" y="446" width="372" height="16" rx="4" fill="#0e1116" stroke="#3a414f" />
        {/* cables */}
        {Array.from({ length: N }, (_, i) => {
          const x = 40 + (i * 320) / (N - 1);
          return (
            <g key={i}>
              <path
                ref={(el) => {
                  pathRefs.current[i] = el;
                }}
                d={`M${x} 34Q${x} 240 ${x} 446`}
                fill="none"
                stroke="url(#gs-steel)"
                strokeWidth="2.2"
                strokeLinecap="round"
                className="[stroke:rgb(226_232_240)] transition-[stroke] duration-300"
              />
              <circle cx={x} cy="30" r="3.2" fill="#ffd60a" />
              <circle cx={x} cy="450" r="3.2" fill="#ffd60a" />
            </g>
          );
        })}
      </svg>
      <p
        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink-950/80 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white backdrop-blur transition-opacity duration-700 ${
          plucked ? "opacity-0" : "opacity-100"
        }`}
      >
        ← Sweep across the cables →
      </p>
    </div>
  );
}
