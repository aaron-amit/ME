"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChatIcon, HardHatIcon, RulerIcon, ShieldIcon } from "../Icons";

const steps = [
  { icon: ChatIcon, t: "Call or WhatsApp", d: "Tell us what's bothering you — pigeons, safety, or both. A quick photo of the space helps." },
  { icon: RulerIcon, t: "We measure & plan", d: "We check your balcony, windows or facade and recommend the right net or grill, with a clear quote." },
  { icon: HardHatIcon, t: "Anchors & border wire", d: "Neat fixing points go in and a tensioned border wire frames every opening." },
  { icon: ShieldIcon, t: "Net in. Pigeons out.", d: "The net is stretched tight and finished cleanly — Neat. Strong. Safe." },
];

const OPENINGS = [0, 1, 2].flatMap((r) => [0, 1].map((c) => ({ x: 62 + c * 214, y: 64 + r * 176, w: 182, h: 128, k: r * 2 + c })));
const PIGEONS = [
  { o: 0, dx: 30, flip: false }, { o: 0, dx: 120, flip: true }, { o: 1, dx: 70, flip: false },
  { o: 2, dx: 100, flip: true }, { o: 3, dx: 40, flip: false }, { o: 3, dx: 132, flip: false }, { o: 5, dx: 86, flip: true },
];
const PIGEON_PATH =
  "M1 13.5c2.6-1.2 5-1.6 7.3-1.4L12.6 7c1.2-1.6 2.8-2.6 4.6-2.5 1.5.1 2.6 1 3.1 2.1l2.7.7-2.4 1.1c-.2 2-1.1 3.7-2.6 5-2 1.8-5 2.7-8.4 2.4L5.4 15.3 1 13.5Z";

const clamp = (v: number) => Math.min(1, Math.max(0, v));

export function InstallStory() {
  const secRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sec = secRef.current!;
    const scene = sceneRef.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = (p: number) => {
      const s = [0, 1, 2, 3].map((i) => clamp((p - i * 0.24) / 0.22));
      s.forEach((v, i) => scene.style.setProperty(`--s${i + 1}`, v.toFixed(3)));
      sec.style.setProperty("--prog", p.toFixed(3));
      setActive(Math.min(3, Math.floor(p * 4 * 0.999)));
    };
    if (reduce) {
      apply(1);
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const total = r.height - innerHeight;
      apply(clamp(-r.top / (total || 1)));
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

  const ActiveIcon = steps[active].icon;

  return (
    <section id="how-it-works" ref={secRef} className="relative h-[360vh] bg-concrete" aria-labelledby="how-title">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="bg-net absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-6 px-4 pt-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8 lg:pt-0">
          <div>
            <p className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.24em] text-ink-500">
              <span className="mr-3 rounded-full bg-ink-950 px-2 py-0.5 text-signal-400">03</span>How it works
            </p>
            <h2 id="how-title" className="mt-3 text-[1.75rem] font-extrabold leading-[1.05] tracking-tight text-ink-950 sm:text-5xl">
              From pigeon problem to <span className="marker marker-now">protected</span> — in four steps.
            </h2>

            {/* Desktop: full list with active highlight */}
            <ol className="relative mt-10 hidden space-y-2 lg:block">
              <span className="absolute bottom-2 left-[1.15rem] top-2 w-px bg-ink-900/10" aria-hidden="true" />
              <span
                className="absolute left-[1.15rem] top-2 w-px origin-top bg-ink-950"
                style={{ height: "calc(100% - 1rem)", transform: "scaleY(var(--prog, 0))" }}
                aria-hidden="true"
              />
              {steps.map((s, i) => (
                <li key={s.t} className={`relative flex gap-5 rounded-2xl p-3 transition-all duration-500 ${active === i ? "bg-white shadow-[0_20px_40px_-25px_rgb(14_17_22/0.5)]" : "opacity-45"}`}>
                  <span
                    className={`relative grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-sm font-medium transition-colors duration-500 ${
                      active >= i ? "bg-ink-950 text-signal-400" : "bg-concrete-dark text-ink-600"
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <span>
                    <span className="flex items-center gap-2 font-display text-lg font-bold text-ink-950">
                      <s.icon className={`h-5 w-5 transition-colors duration-500 ${active === i ? "text-ink-950" : "text-ink-400"}`} />
                      {s.t}
                    </span>
                    <span className={`grid transition-[grid-template-rows] duration-500 ${active === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <span className="block min-h-0 overflow-hidden text-[0.95rem] leading-relaxed text-ink-600">{s.d}</span>
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            {/* Mobile: only the active step */}
            <div className="mt-4 min-h-[6.5rem] lg:hidden" aria-live="polite">
              <div className="flex gap-1.5">
                {steps.map((_, i) => (
                  <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${active >= i ? "bg-ink-950" : "bg-ink-900/15"}`} />
                ))}
              </div>
              <p key={active} className="mt-4 [animation:fade-up_0.6s_var(--ease-out-expo)_both]">
                <span className="font-mono text-xs text-ink-500">Step 0{active + 1}</span>
                <span className="mt-1 flex items-center gap-2 font-display text-xl font-bold text-ink-950">
                  <ActiveIcon className="h-6 w-6" />
                  {steps[active].t}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-600">{steps[active].d}</span>
              </p>
            </div>
            {/* Full list for no-JS / crawlers */}
            <ol className="sr-only">
              {steps.map((s) => (
                <li key={s.t}>
                  {s.t}: {s.d}
                </li>
              ))}
            </ol>
          </div>

          <div ref={sceneRef} className="relative mx-auto w-full max-w-[25rem] sm:max-w-md lg:max-w-[34rem]" style={{ "--s1": 0, "--s2": 0, "--s3": 0, "--s4": 0 } as CSSProperties}>
            <svg viewBox="0 0 520 600" className="h-auto max-h-[58svh] w-full lg:max-h-[78svh]" role="img" aria-label="Illustration: an apartment facade where pigeons sit on balcony railings until nets are installed and the birds fly away">
              <defs>
                <linearGradient id="is-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#cfd9f2" />
                  <stop offset="1" stopColor="#f6f4ef" />
                </linearGradient>
                <pattern id="is-net" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <path d="M0 0H11M0 0V11" stroke="#ffffff" strokeWidth="1.1" />
                </pattern>
                <linearGradient id="is-room" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#2a3040" />
                  <stop offset="1" stopColor="#3c4456" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="520" height="600" rx="28" fill="url(#is-sky)" />
              <rect x="36" y="36" width="448" height="580" rx="6" fill="#e6e1d5" stroke="#0e1116" strokeWidth="2" />

              {OPENINGS.map((o) => (
                <g key={o.k}>
                  <rect x={o.x} y={o.y} width={o.w} height={o.h} fill="url(#is-room)" />
                  {/* warm interior light */}
                  <rect x={o.x + 14} y={o.y + 16} width="38" height="54" rx="3" fill="#ffd27a" opacity="0.25" />
                  {/* railing */}
                  <rect x={o.x} y={o.y + o.h - 44} width={o.w} height="5" fill="#f3efe6" />
                  {[...Array(10)].map((_, i) => (
                    <rect key={i} x={o.x + 6 + i * 18.4} y={o.y + o.h - 39} width="2.5" height="39" fill="#f3efe6" opacity="0.9" />
                  ))}
                  {/* slab */}
                  <rect x={o.x - 10} y={o.y + o.h} width={o.w + 20} height="12" fill="#cfc8b8" stroke="#0e1116" strokeWidth="1.5" />
                  {/* droppings, cleaned away during install */}
                  <g style={{ opacity: "calc(1 - var(--s3) * 1.4)" }}>
                    {[0.2, 0.42, 0.7, 0.85].map((f, i) => (
                      <circle key={i} cx={o.x + o.w * f} cy={o.y + o.h + 5} r="2.4" fill="#ffffff" />
                    ))}
                  </g>

                  {/* Step 2: dimension lines */}
                  <g stroke="#0e1116" strokeWidth="1.4" fill="none" style={{ opacity: "calc(var(--s2) * 1.4 - var(--s4) * 1.2)" }}>
                    <path d={`M${o.x} ${o.y - 9}H${o.x + o.w}`} pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: "calc(1 - var(--s2))" }} />
                    <path d={`M${o.x} ${o.y - 14}v10M${o.x + o.w} ${o.y - 14}v10`} />
                    <path d={`M${o.x + o.w + 9} ${o.y}V${o.y + o.h}`} pathLength={1} strokeDasharray="1" style={{ strokeDashoffset: "calc(1 - var(--s2))" }} />
                  </g>

                  {/* Step 4: net drops in from the top */}
                  <rect
                    x={o.x}
                    y={o.y}
                    width={o.w}
                    height={o.h}
                    fill="url(#is-net)"
                    style={{ transform: "scaleY(var(--s4))", transformOrigin: "top", transformBox: "fill-box", opacity: 0.95 }}
                  />

                  {/* Step 3: border wire + anchor points */}
                  <rect
                    x={o.x + 1}
                    y={o.y + 1}
                    width={o.w - 2}
                    height={o.h - 2}
                    fill="none"
                    stroke="#ffd60a"
                    strokeWidth="2.6"
                    pathLength={1}
                    strokeDasharray="1"
                    style={{ strokeDashoffset: "calc(1 - var(--s3))" }}
                  />
                  {[...Array(8)].map((_, i) => {
                    const t = i / 8;
                    const per = 2 * (o.w + o.h);
                    let d = t * per;
                    let x = o.x, y = o.y;
                    if (d < o.w) x += d;
                    else if ((d -= o.w) < o.h) (x += o.w), (y += d);
                    else if ((d -= o.h) < o.w) (x += o.w - d), (y += o.h);
                    else (d -= o.w), (y += o.h - d);
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r="4"
                        fill="#ffd60a"
                        stroke="#0e1116"
                        strokeWidth="1.5"
                        style={{ opacity: `clamp(0, calc(var(--s3) * 9 - ${i}), 1)` }}
                      />
                    );
                  })}
                </g>
              ))}

              {/* Pigeons: perched, then fly away as the nets go in */}
              {PIGEONS.map((p, i) => {
                const o = OPENINGS[p.o];
                const x = o.x + p.dx;
                const y = o.y + o.h - 60;
                const dir = i % 2 ? 1 : -1;
                return (
                  <g
                    key={i}
                    style={{
                      transform: `translate(calc(var(--s4) * ${dir * (120 + i * 20)}px), calc(var(--s4) * ${-260 - i * 30}px)) rotate(calc(var(--s4) * ${dir * -25}deg))`,
                      opacity: "calc(1 - var(--s4) * 1.15)",
                    }}
                  >
                    <g transform={`translate(${x} ${y}) ${p.flip ? "scale(-1 1)" : ""}`}>
                      <g className="animate-float" style={{ animationDuration: `${2.2 + (i % 3) * 0.5}s` }}>
                        <path d={PIGEON_PATH} fill="#5b6474" />
                        <circle cx="18.2" cy="7.2" r="0.9" fill="#ffd60a" />
                        <path d="M10 15.6v3M13 15.6v3" stroke="#e8705a" strokeWidth="1.2" />
                      </g>
                    </g>
                  </g>
                );
              })}

              {/* Final stamp */}
              <g style={{ opacity: "clamp(0, calc((var(--s4) - 0.82) * 6), 1)" }}>
                <g style={{ transform: "scale(calc(0.7 + var(--s4) * 0.3))", transformOrigin: "260px 300px" }}>
                  <rect x="150" y="270" width="220" height="60" rx="30" fill="#0e1116" />
                  <path d="M180 300l9 9 17-18" stroke="#ffd60a" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="220" y="308" fill="#ffffff" fontFamily="var(--font-mono-src), monospace" fontSize="19" fontWeight="600" letterSpacing="3">
                    PROTECTED
                  </text>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
