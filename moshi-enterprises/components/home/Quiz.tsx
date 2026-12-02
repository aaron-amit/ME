"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowIcon, BabyIcon, BirdIcon, FanIcon, RefreshIcon, SparkleIcon, WhatsAppIcon } from "../Icons";
import { whatsappHref } from "@/lib/site";
import { getService } from "@/lib/services";

const problems = [
  { id: "pigeons", icon: BirdIcon, label: "Pigeons, droppings & nesting", service: "pigeon-nets" },
  { id: "kids", icon: BabyIcon, label: "Kids or pets near an open balcony", service: "balcony-safety-nets" },
  { id: "birds", icon: FanIcon, label: "Birds around windows, AC or ducts", service: "bird-nets" },
  { id: "look", icon: SparkleIcon, label: "Safety with a premium, open look", service: "invisible-grills" },
];
const places = ["Balcony", "Windows / AC area", "Duct or shaft", "Whole building", "Terrace / open area"];

/** Two-tap recommender that ends in a pre-filled WhatsApp enquiry. */
export function Quiz() {
  const [problem, setProblem] = useState<(typeof problems)[number] | null>(null);
  const [place, setPlace] = useState<string | null>(null);
  const step = !problem ? 0 : !place ? 1 : 2;
  const svc = problem ? getService(problem.service)! : null;

  const message =
    svc && place
      ? `Hi Moshi Enterprises, I'm interested in ${svc.name} for my ${place.toLowerCase()} in Kakinada. My concern: ${problem!.label.toLowerCase()}. Please share a quote.`
      : undefined;

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-50px_rgb(14_17_22/0.6)] ring-1 ring-ink-900/5 sm:p-10">
      {/* progress */}
      <div className="flex items-center gap-3">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-concrete">
            <span className={`block h-full origin-left rounded-full bg-ink-950 transition-transform duration-700 ease-[var(--ease-out-expo)] ${step >= i ? "scale-x-100" : "scale-x-0"}`} />
          </span>
        ))}
        <span className="font-mono text-xs text-ink-500">{Math.min(step + 1, 3)}/3</span>
      </div>

      <div className="relative mt-8 min-h-[21rem] sm:min-h-[17rem]">
        {step === 0 && (
          <fieldset key="q1" className="[animation:fade-up_0.6s_var(--ease-out-expo)_both]">
            <legend className="font-display text-2xl font-bold text-ink-950 sm:text-3xl">What&apos;s bothering you?</legend>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {problems.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProblem(p)}
                  className="group flex items-center gap-4 rounded-2xl border border-ink-900/10 bg-paper p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-950 hover:bg-signal-400 [animation:fade-up_0.6s_var(--ease-out-expo)_both]"
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-2xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <p.icon className="h-6 w-6 text-ink-950" />
                  </span>
                  <span className="font-semibold text-ink-900">{p.label}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset key="q2" className="[animation:fade-up_0.6s_var(--ease-out-expo)_both]">
            <legend className="font-display text-2xl font-bold text-ink-950 sm:text-3xl">Where do you need it?</legend>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {places.map((p, i) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPlace(p)}
                  className="rounded-full border border-ink-900/15 bg-paper px-5 py-3 font-semibold text-ink-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink-950 hover:bg-signal-400 [animation:fade-up_0.6s_var(--ease-out-expo)_both]"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {p}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setProblem(null)} className="mt-6 text-sm font-medium text-ink-500 underline-offset-4 hover:underline">
              ← Back
            </button>
          </fieldset>
        )}

        {step === 2 && svc && (
          <div key="res" className="[animation:fade-up_0.7s_var(--ease-out-expo)_both]" aria-live="polite">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-ink-500">Your fix</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-ink-950 sm:text-4xl">
              <span className="marker marker-now">{svc.name}</span>
            </p>
            <p className="mt-2 font-telugu font-semibold text-ink-600">{svc.telugu}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-ink-600">{svc.promise}</p>
            {problem!.id === "kids" && (
              <p className="mt-3 max-w-xl text-sm text-ink-500">Want something rigid and permanent? Ask us about invisible grills too.</p>
            )}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappHref(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="sheen inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-ink-950 px-6 font-semibold text-white"
              >
                <WhatsAppIcon className="h-5 w-5 text-signal-400" /> Send this to WhatsApp
              </a>
              <Link href={`/services/${svc.slug}/`} className="group inline-flex items-center justify-center gap-2 px-3 py-3 font-semibold text-ink-900">
                Learn more <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setProblem(null);
                  setPlace(null);
                }}
                className="inline-flex items-center gap-2 px-3 py-3 text-sm font-medium text-ink-500 hover:text-ink-900 sm:ml-auto"
              >
                <RefreshIcon className="h-4 w-4" /> Start over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
