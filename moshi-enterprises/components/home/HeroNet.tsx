"use client";

import { useEffect, useRef, useState } from "react";
import { HandIcon } from "../Icons";

/* Deterministic skyline so server and client markup match */
function skyline() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const blds: { x: number; w: number; h: number; wins: { x: number; y: number; d: number }[] }[] = [];
  let x = -4;
  while (x < 404) {
    const w = 14 + rnd() * 26;
    const h = 22 + rnd() * 78;
    const wins = [];
    for (let wy = 120 - h + 6; wy < 114; wy += 8)
      for (let wx = x + 3; wx < x + w - 4; wx += 6) if (rnd() > 0.72) wins.push({ x: wx, y: wy, d: Math.round(rnd() * 3000) });
    blds.push({ x, w, h, wins });
    x += w + rnd() * 3;
  }
  return blds;
}
const CITY = skyline();

type Bird = { sx: number; sy: number; tx: number; ty: number; ex: number; ey: number; z: number; phase: 0 | 1; t: number; speed: number };
type Feather = { x: number; y: number; vx: number; vy: number; r: number; life: number };

export function HeroNet() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [blocked, setBlocked] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, dpr = 1, SP = 22;
    let cols = 0, rows = 0;
    let X = new Float32Array(0), Y = new Float32Array(0), OX = new Float32Array(0), OY = new Float32Array(0);
    let BX = new Float32Array(0), BY = new Float32Array(0);
    let pinned = new Uint8Array(0);
    let links: Uint32Array = new Uint32Array(0); // pairs of indices
    const pointer = { x: 0, y: 0, active: false };
    const birds: Bird[] = [];
    const feathers: Feather[] = [];
    let nextBird = 900;
    let running = false, raf = 0, last = 0, time = 0;

    const build = () => {
      const r = wrap.getBoundingClientRect();
      W = r.width;
      H = r.height;
      dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      SP = W < 420 ? 19 : 23;
      cols = Math.ceil(W / SP) + 1;
      rows = Math.ceil(H / SP) + 1;
      const n = cols * rows;
      X = new Float32Array(n); Y = new Float32Array(n); OX = new Float32Array(n); OY = new Float32Array(n);
      BX = new Float32Array(n); BY = new Float32Array(n);
      pinned = new Uint8Array(n);
      const offX = (W - (cols - 1) * SP) / 2, offY = (H - (rows - 1) * SP) / 2;
      const l: number[] = [];
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          X[k] = OX[k] = BX[k] = offX + i * SP;
          Y[k] = OY[k] = BY[k] = offY + j * SP;
          pinned[k] = i === 0 || j === 0 || i === cols - 1 || j === rows - 1 ? 1 : 0;
          if (i < cols - 1) l.push(k, k + 1);
          if (j < rows - 1) l.push(k, k + cols);
        }
      links = Uint32Array.from(l);
    };

    const impulse = (cx: number, cy: number, radius: number, strength: number) => {
      for (let k = 0; k < X.length; k++) {
        if (pinned[k]) continue;
        const dx = X[k] - cx, dy = Y[k] - cy;
        const d = Math.hypot(dx, dy);
        if (d < radius && d > 0.01) {
          const f = (1 - d / radius) * strength;
          OX[k] -= (dx / d) * f;
          OY[k] -= (dy / d) * f;
        }
      }
    };

    const spawnBird = () => {
      const tx = W * (0.25 + Math.random() * 0.5);
      const ty = H * (0.2 + Math.random() * 0.4);
      const fromLeft = Math.random() > 0.5;
      birds.push({
        sx: fromLeft ? W * 0.15 : W * 0.85,
        sy: H * (0.25 + Math.random() * 0.2),
        tx, ty,
        ex: tx + (fromLeft ? 1 : -1) * W * (0.5 + Math.random() * 0.3),
        ey: -H * 0.1,
        z: 0, phase: 0, t: 0,
        speed: 0.55 + Math.random() * 0.25,
      });
    };

    const drawBird = (x: number, y: number, s: number, flap: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#151925";
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.quadraticCurveTo(side * 12, -7 - flap * 10, side * 25, -3 - flap * 15);
        ctx.quadraticCurveTo(side * 14, 1 - flap * 3, 0, 4);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.ellipse(0, 2, 5.2, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -8, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-4, 9);
      ctx.lineTo(0, 16);
      ctx.lineTo(4, 9);
      ctx.fill();
      ctx.restore();
    };

    const step = (dt: number) => {
      time += dt;
      // Verlet integrate with damping + a faint breeze
      const breeze = Math.sin(time * 0.0011) * 0.06;
      for (let k = 0; k < X.length; k++) {
        if (pinned[k]) continue;
        const vx = (X[k] - OX[k]) * 0.955;
        const vy = (Y[k] - OY[k]) * 0.955;
        OX[k] = X[k];
        OY[k] = Y[k];
        X[k] += vx + breeze * Math.sin(Y[k] * 0.02 + time * 0.002);
        Y[k] += vy;
        // weak pull home keeps the net taut
        X[k] += (BX[k] - X[k]) * 0.012;
        Y[k] += (BY[k] - Y[k]) * 0.012;
      }
      // Pointer pushes the mesh aside
      if (pointer.active) {
        const R = Math.max(42, W * 0.09);
        for (let k = 0; k < X.length; k++) {
          if (pinned[k]) continue;
          const dx = X[k] - pointer.x, dy = Y[k] - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < R && d > 0.01) {
            X[k] += ((pointer.x + (dx / d) * R) - X[k]) * 0.35;
            Y[k] += ((pointer.y + (dy / d) * R) - Y[k]) * 0.35;
          }
        }
      }
      // Distance constraints
      for (let it = 0; it < 3; it++) {
        for (let m = 0; m < links.length; m += 2) {
          const a = links[m], b = links[m + 1];
          const dx = X[b] - X[a], dy = Y[b] - Y[a];
          const d = Math.hypot(dx, dy) || 0.0001;
          const diff = ((d - SP) / d) * 0.5;
          const ox = dx * diff, oy = dy * diff;
          if (!pinned[a]) { X[a] += ox; Y[a] += oy; }
          if (!pinned[b]) { X[b] -= ox; Y[b] -= oy; }
        }
      }
      // Birds
      nextBird -= dt;
      if (nextBird <= 0 && birds.length < 2) {
        spawnBird();
        nextBird = 2600 + Math.random() * 2600;
      }
      for (let b = birds.length - 1; b >= 0; b--) {
        const bd = birds[b];
        bd.t += dt;
        if (bd.phase === 0) {
          bd.z = Math.min(1, bd.z + dt * 0.00062 * bd.speed);
          if (bd.z >= 1) {
            bd.phase = 1;
            impulse(bd.tx, bd.ty, SP * 3.4, 9);
            setBlocked((n) => n + 1);
            for (let f = 0; f < 4; f++)
              feathers.push({ x: bd.tx, y: bd.ty, vx: (Math.random() - 0.5) * 0.08, vy: -Math.random() * 0.05, r: Math.random() * Math.PI, life: 1 });
          }
        } else {
          bd.z = Math.max(0, bd.z - dt * 0.00075);
          if (bd.z <= 0) birds.splice(b, 1);
        }
      }
      for (let f = feathers.length - 1; f >= 0; f--) {
        const p = feathers[f];
        p.vy += 0.00006 * dt;
        p.x += p.vx * dt + Math.sin(time * 0.004 + f) * 0.3;
        p.y += p.vy * dt;
        p.r += 0.003 * dt;
        p.life -= dt * 0.0005;
        if (p.life <= 0) feathers.splice(f, 1);
      }
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // Birds sit behind the net
      for (const bd of birds) {
        const e = bd.phase === 0 ? bd.z * bd.z : bd.z;
        const x = bd.phase === 0 ? bd.sx + (bd.tx - bd.sx) * bd.z : bd.ex + (bd.tx - bd.ex) * bd.z;
        const y = bd.phase === 0 ? bd.sy + (bd.ty - bd.sy) * bd.z : bd.ey + (bd.ty - bd.ey) * bd.z;
        const flap = Math.sin(bd.t * (bd.phase === 0 ? 0.018 : 0.03));
        drawBird(x, y, 0.25 + e * 1.15, flap, 0.35 + e * 0.65);
      }
      for (const p of feathers) {
        ctx.save();
        ctx.globalAlpha = p.life * 0.9;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = "#e9ecf5";
        ctx.beginPath();
        ctx.ellipse(0, 0, 1.6, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Net, bucketed by stretch so stressed strands glow yellow
      const calm = new Path2D(), warm = new Path2D(), hot = new Path2D();
      for (let m = 0; m < links.length; m += 2) {
        const a = links[m], b = links[m + 1];
        const s = Math.hypot(X[b] - X[a], Y[b] - Y[a]) / SP;
        const p = s > 1.22 ? hot : s > 1.07 ? warm : calm;
        p.moveTo(X[a], Y[a]);
        p.lineTo(X[b], Y[b]);
      }
      ctx.lineCap = "round";
      ctx.lineWidth = 1.15;
      ctx.strokeStyle = "rgba(255,255,255,0.42)";
      ctx.stroke(calm);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = "rgba(255,229,102,0.75)";
      ctx.stroke(warm);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = "rgba(255,214,10,1)";
      ctx.stroke(hot);
    };

    const loop = (now: number) => {
      const dt = Math.min(40, now - (last || now));
      last = now;
      step(dt);
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    build();
    draw();

    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(wrap);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onMove = (e: PointerEvent) => {
      Object.assign(pointer, local(e), { active: true });
      setTouched(true);
    };
    const onLeave = () => (pointer.active = false);
    const onDown = (e: PointerEvent) => {
      const p = local(e);
      impulse(p.x, p.y, SP * 4, 12);
      setTouched(true);
      if (reduce) return;
      start();
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    const onUp = (e: PointerEvent) => e.pointerType !== "mouse" && onLeave();
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerdown", onDown);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div className="relative" data-cursor="Push">
      {/* Balcony "window" */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-dusk-950 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.9)] ring-1 ring-white/5">
        <div ref={wrapRef} className="relative aspect-[4/4.6] w-full sm:aspect-[4/4.2]">
          {/* Dusk sky */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#0a1033_0%,#1b2a6b_38%,#6b4fa0_64%,#ff8a5b_86%,#ffc56b_100%)]" />
          <div className="absolute bottom-[14%] left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#ffd27a] opacity-70 blur-2xl" />
          <div className="absolute bottom-[17%] left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-[#ffe9b0]" />
          {/* Stars */}
          {[...Array(14)].map((_, i) => (
            <span
              key={i}
              className="absolute h-0.5 w-0.5 animate-twinkle rounded-full bg-white"
              style={{ left: `${(i * 37) % 97}%`, top: `${(i * 23) % 34}%`, animationDelay: `${(i * 410) % 3000}ms` }}
            />
          ))}
          {/* Skyline */}
          <svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[34%] w-full" aria-hidden="true">
            {CITY.map((b, i) => (
              <g key={i}>
                <rect x={b.x} y={120 - b.h} width={b.w} height={b.h} fill="#0d1230" />
                {b.wins.map((w, j) => (
                  <rect key={j} x={w.x} y={w.y} width="2.2" height="3" fill="#ffd60a" className="animate-twinkle" style={{ animationDelay: `${w.d}ms` }} />
                ))}
              </g>
            ))}
          </svg>
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full touch-pan-y" aria-hidden="true" />

          {/* Balcony frame: ceiling, walls, railing */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[5%] bg-gradient-to-b from-[#d8d2c4] to-[#bfb8a8] shadow-[0_6px_14px_rgb(0_0_0/0.35)]" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[4%] bg-gradient-to-r from-[#c9c2b2] to-[#a9a291]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[4%] bg-gradient-to-l from-[#c9c2b2] to-[#a9a291]" />
          <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[17%] w-full" aria-hidden="true">
            <rect x="0" y="6" width="400" height="7" rx="2" fill="#efeae0" />
            {[...Array(19)].map((_, i) => (
              <rect key={i} x={14 + i * 20.5} y="13" width="4" height="67" fill="#e4ded2" />
            ))}
            <rect x="0" y="74" width="400" height="6" fill="#cfc8b8" />
          </svg>
        </div>

        {/* HUD */}
        <div className="pointer-events-none absolute left-[7%] top-[9%] flex items-center gap-2 rounded-full bg-ink-950/70 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/80 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping-slow rounded-full bg-signal-400" />
            <span className="relative h-2 w-2 rounded-full bg-signal-400" />
          </span>
          Live net test
        </div>
        <div className="pointer-events-none absolute bottom-[20%] right-[7%] rounded-2xl bg-ink-950/75 px-4 py-3 text-right backdrop-blur" aria-hidden="true">
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-white/55">Pigeons blocked</p>
          <p key={blocked} className="font-display text-3xl font-extrabold tabular-nums text-signal-400 [animation:pop_0.5s_var(--ease-out-expo)]">
            {String(blocked).padStart(2, "0")}
          </p>
        </div>
        <p
          className={`pointer-events-none absolute bottom-[20%] left-[7%] max-w-[11rem] rounded-2xl bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-ink-900 shadow-lg transition-all duration-700 ${
            touched ? "translate-y-2 opacity-0" : "animate-float"
          }`}
        >
          <HandIcon className="mr-1 inline h-4 w-4 -translate-y-px text-ink-950" /> Go on — push the net. It springs right back.
        </p>
      </div>
    </div>
  );
}
