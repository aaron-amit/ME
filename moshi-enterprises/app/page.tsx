import Link from "next/link";
import { Photo } from "@/components/Photo";
import type { CSSProperties } from "react";
import { HeroNet } from "@/components/home/HeroNet";
import { RotatingWord } from "@/components/home/RotatingWord";
import { StackCards } from "@/components/home/StackCards";
import { FlipCard } from "@/components/home/FlipCard";
import { InstallStory } from "@/components/home/InstallStory";
import { GrillStrings } from "@/components/home/GrillStrings";
import { Quiz } from "@/components/home/Quiz";
import { Gallery, type GalleryItem } from "@/components/Gallery";
import { Faq } from "@/components/Faq";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { Split, scrubWords, d } from "@/components/motion/Split";
import { CallButton, Eyebrow, TextLink, WhatsAppButton } from "@/components/ui";
import {
  ArrowUpRightIcon,
  BabyIcon,
  ClockIcon,
  CloudIcon,
  EyeIcon,
  FacebookIcon,
  FanIcon,
  GridIcon,
  HomeIcon,
  InstagramIcon,
  LockIcon,
  NoBirdIcon,
  PinIcon,
  SealCheckIcon,
  ShieldIcon,
  SprayIcon,
  ToolsIcon,
  YouTubeIcon,
} from "@/components/Icons";
import { generalFaqs, images, photos, services } from "@/lib/services";
import { faqSchema } from "@/lib/schema";
import { site, telHref, whatsappHref } from "@/lib/site";

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  return (
    <section id="top" className="grain relative isolate overflow-hidden bg-ink-950 text-white">
      <div className="bg-net-light absolute inset-0 -z-10 opacity-70 [mask-image:radial-gradient(ellipse_at_30%_40%,#000_20%,transparent_70%)]" />
      <div className="absolute -left-40 top-20 -z-10 h-[30rem] w-[30rem] rounded-full bg-dusk-600/30 blur-[130px]" />
      <div className="absolute -right-20 bottom-0 -z-10 h-[24rem] w-[24rem] rounded-full bg-signal-400/10 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:min-h-[100svh] lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:px-8 lg:pb-16 lg:pt-28">
        <div>
          <p className="fade-now inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-xs text-white/75 backdrop-blur sm:text-sm">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-signal-400 text-ink-950">
              <PinIcon className="h-3.5 w-3.5" />
            </span>
            Serving {site.area}
          </p>

          <h1 className="mt-7">
            <span className="fade-now block font-mono text-[0.7rem] font-medium uppercase tracking-[0.22em] text-signal-400 sm:text-xs" style={d(80)}>
              Pigeon nets · Safety nets · Invisible grills in Kakinada
            </span>
            <span className="split-now mt-4 block text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[4.6rem] xl:text-[5rem]">
              <span className="whitespace-nowrap">
                <Split parts={["Let the breeze in."]} />
              </span>
              <br />
              <Split parts={["Keep the"]} start={4} />
              <span className="split-w">
                <span style={{ "--i": 6 } as CSSProperties}>
                  <RotatingWord words={["pigeons", "birds", "worry", "risks"]} />
                </span>
              </span>{" "}
              <Split parts={["out."]} start={7} />
            </span>
          </h1>

          <p className="fade-now mt-6 font-telugu text-lg font-bold text-signal-300 sm:text-xl" style={d(500)}>
            {site.teluguTagline}…
          </p>

          <p className="fade-now mt-4 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg" style={d(600)}>
            Pigeon nets, balcony safety nets, bird nets and invisible grills — strong, weather-proof and neatly installed for
            homes and apartments. You keep the view. You lose the mess and the worry.
          </p>

          <div className="fade-now mt-9 flex flex-col gap-3 sm:flex-row" style={d(720)}>
            <WhatsAppButton>Get a free quote</WhatsAppButton>
            <CallButton />
          </div>

          <ul className="fade-now mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60" style={d(850)}>
            {[
              { icon: ShieldIcon, t: "Strong & durable" },
              { icon: CloudIcon, t: "Weather proof" },
              { icon: ToolsIcon, t: "Neat installation" },
            ].map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-2">
                <Icon className="h-4.5 w-4.5 text-signal-400" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="fade-now relative" style={d(300)}>
          <HeroNet />
        </div>
      </div>

      <a href="#statement" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.3em] text-white/40 lg:flex">
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-signal-400 [animation:scroll-line_1.8s_var(--ease-premium)_infinite]" />
        </span>
      </a>
    </section>
  );
}

/* ───────────────────────── Marquee ───────────────────────── */

function Marquee() {
  const a = ["Pigeon Nets", "Balcony Safety Nets", "Bird Nets", "Invisible Grills", "Neat · Strong · Safe", "Homes & Apartments"];
  const b = ["పావురాల సమస్యకు పరిష్కారం", "మీ కుటుంబం మీ భద్రత", "నాణ్యతతో సురక్షితమైన సేవలు", "బాల్కనీకి సేఫ్టీ • స్టైలిష్ లుక్"];
  return (
    <div className="relative z-10 -my-6 overflow-hidden py-6" aria-label="Our services">
      <div className="-rotate-2 scale-105 bg-signal-400 py-4 text-ink-950 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.4)]">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap hover:[animation-play-state:paused]" aria-hidden="true">
          {[...a, ...a].map((t, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-xl font-extrabold uppercase tracking-tight sm:text-3xl">
              {t}
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                <path d="M12 2l2.4 7.6H22l-6.2 4.6 2.4 7.6L12 17.2 5.8 21.8l2.4-7.6L2 9.6h7.6z" fill="currentColor" />
              </svg>
            </span>
          ))}
        </div>
      </div>
      <div className="mt-1 rotate-1 scale-105 bg-ink-950 py-3 text-white">
        <div className="flex w-max animate-marquee-rev gap-12 whitespace-nowrap" aria-hidden="true">
          {[...b, ...b, ...b].map((t, i) => (
            <span key={i} className="flex items-center gap-12 font-telugu text-base font-bold sm:text-lg">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-signal-400" />
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">{a.join(", ")}</p>
    </div>
  );
}

/* ───────────────────────── Statement ───────────────────────── */

function Statement() {
  const text =
    "Pigeons don't read “no entry” signs. They do respect a well-tensioned net. We protect balconies, windows and entire buildings across Kakinada — so your family keeps the view, the light and the breeze, and loses the mess and the worry.";
  const { nodes, count } = scrubWords(text);
  return (
    <section id="statement" className="relative overflow-hidden bg-paper pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.35fr_0.65fr] lg:gap-20 lg:px-8">
        <div>
          <div data-reveal>
            <Eyebrow index="01">Why it matters</Eyebrow>
          </div>
          <p
            data-scrub
            style={{ "--n": count } as CSSProperties}
            className="mt-8 font-display text-[1.75rem] font-bold leading-[1.18] tracking-[-0.02em] text-ink-950 sm:text-[2.6rem] lg:text-[3.1rem]"
          >
            {nodes}
          </p>
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={d(100)}>
            <TextLink href="#services">See what we install</TextLink>
            <TextLink href="#find-your-fix">Find your fix in 2 taps</TextLink>
          </div>
        </div>

        {/* Floating photo collage with layered parallax */}
        <div className="relative h-[26rem] sm:h-[30rem] lg:h-auto">
          {/* Parallax layers are over-scanned (-inset-y) so movement never exposes the frame */}
          <div data-reveal="clip" className="absolute right-0 top-0 aspect-[3/4.2] w-[62%] overflow-hidden rounded-3xl bg-concrete">
            <div className="absolute inset-0">
              <div data-parallax="0.06" className="absolute inset-x-0 -inset-y-10">
                <Photo img={photos.towerAc} sizes="(min-width: 1024px) 20vw, 60vw" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
          <div data-reveal="clip" style={d(150)} className="absolute bottom-6 left-0 aspect-[4/3] w-[58%] overflow-hidden rounded-3xl border-4 border-paper bg-concrete shadow-2xl lg:bottom-0">
            <div className="absolute inset-0">
              <div data-parallax="0.1" className="absolute inset-x-0 -inset-y-14">
                <Photo img={photos.pigeonsFlying} sizes="(min-width: 1024px) 20vw, 60vw" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
          <div data-reveal="scale" style={d(400)} aria-hidden="true" className="absolute bottom-[42%] left-[6%] grid h-24 w-24 animate-spin-slow place-items-center rounded-full bg-signal-400 text-ink-950">
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <defs>
                <path id="circ" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" />
              </defs>
              <text fontSize="10.5" fontFamily="var(--font-mono-src), monospace" letterSpacing="2.4" fill="currentColor">
                <textPath href="#circ">SAFETY • QUALITY • TRUST •</textPath>
              </text>
            </svg>
            <ShieldIcon className="h-7 w-7" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Services (stacking cards) ───────────────────────── */

const cardThemes = [
  { bg: "bg-ink-950 text-white", muted: "text-white/60", chip: "border-white/15 text-white/80", accent: "text-signal-400", link: "text-white" },
  { bg: "bg-white text-ink-950 ring-1 ring-ink-900/10", muted: "text-ink-600", chip: "border-ink-900/15 text-ink-700", accent: "text-ink-500", link: "text-ink-950" },
  { bg: "bg-signal-400 text-ink-950", muted: "text-ink-800", chip: "border-ink-950/20 text-ink-900", accent: "text-ink-700", link: "text-ink-950" },
  { bg: "bg-dusk-800 text-white", muted: "text-white/65", chip: "border-white/20 text-white/85", accent: "text-signal-400", link: "text-white" },
];

function Services() {
  return (
    <section id="services" className="relative bg-paper pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div data-reveal>
              <Eyebrow index="02">What we install</Eyebrow>
            </div>
            <h2 data-reveal="words" className="mt-5 text-[2.3rem] font-extrabold leading-[1] tracking-[-0.03em] text-ink-950 sm:text-6xl">
              <Split parts={["Four ways to", { text: "protect", className: "marker" }, "your home."]} />
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-ink-600" style={d(150)}>
            One standard across all of them: strong materials, a clean finish and installation done right the first time.
          </p>
        </div>

        <StackCards>
          <div className="mt-14 space-y-6 lg:mt-20">
            {services.map((s, i) => {
              const t = cardThemes[i];
              return (
                <div key={s.slug} data-stack-card className="sticky" style={{ top: `calc(5.5rem + ${i * 1.25}rem)` }}>
                  <article className={`origin-top overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-50px_rgb(14_17_22/0.8)] will-change-transform ${t.bg}`}>
                    <div className="grid lg:min-h-[32rem] lg:grid-cols-[1.1fr_0.9fr]">
                      <div className="flex flex-col p-7 sm:p-10 lg:p-12">
                        <div className="flex items-center justify-between">
                          <span className={`font-mono text-sm ${t.accent}`}>
                            0{i + 1} <span className="opacity-50">/ 0{services.length}</span>
                          </span>
                          <span className={`font-telugu text-sm font-semibold ${t.muted}`}>{s.telugu}</span>
                        </div>
                        <h3 className="mt-8 text-4xl font-extrabold leading-none tracking-[-0.03em] sm:text-6xl">{s.name}</h3>
                        <p className={`mt-3 font-display text-lg font-semibold ${t.muted}`}>{s.kicker}</p>
                        <p className={`mt-5 max-w-lg leading-relaxed ${t.muted}`}>{s.summary}</p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {s.benefits.map((b) => (
                            <li key={b.title} className={`rounded-full border px-3.5 py-1.5 text-sm font-medium ${t.chip}`}>
                              {b.title}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-3 pt-9">
                          <Link
                            href={`/services/${s.slug}/`}
                            className={`group inline-flex items-center gap-3 font-semibold ${t.link}`}
                            aria-label={`Explore ${s.name} in Kakinada`}
                          >
                            <span className="grid h-11 w-11 place-items-center rounded-full bg-current transition-transform duration-500 group-hover:rotate-45">
                              <ArrowUpRightIcon className={`h-5 w-5 ${i === 2 ? "text-signal-400" : i === 1 ? "text-white" : "text-ink-950"}`} />
                            </span>
                            Explore {s.short}
                          </Link>
                          <a
                            href={whatsappHref(`Hi Moshi Enterprises, I'm interested in ${s.name}. Please share details.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-sm font-semibold underline decoration-1 underline-offset-4 opacity-80 transition-opacity hover:opacity-100 ${t.link}`}
                          >
                            Enquire on WhatsApp
                          </a>
                        </div>
                      </div>
                      <div className="relative min-h-[15rem] overflow-hidden sm:min-h-[20rem] lg:m-3 lg:rounded-[1.5rem]">
                        <Photo
                          img={s.image}
                          sizes="(min-width: 1024px) 40vw, 100vw"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent" />
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </StackCards>
      </div>
    </section>
  );
}

/* ───────────────────────── Problems (flip cards) ───────────────────────── */

const problems = [
  { icon: SprayIcon, p: "Droppings on the balcony every single morning", f: "Pigeon nets seal the balcony. No perch, no droppings, no daily scrubbing.", s: "Pigeon Nets" },
  { icon: FanIcon, p: "Nests in the AC duct, feathers in the laundry", f: "Bird nets close ducts, shafts and AC areas neatly — still serviceable.", s: "Bird Nets" },
  { icon: BabyIcon, p: "A toddler or pet near an open balcony", f: "Balcony safety nets add a strong barrier from railing to ceiling.", s: "Balcony Safety Nets" },
  { icon: LockIcon, p: "Iron grills that make home feel like a cage", f: "Invisible grills give rigid safety with an open, modern view.", s: "Invisible Grills" },
];

function Problems() {
  return (
    <section className="grain relative isolate overflow-hidden bg-ink-900 py-24 text-white sm:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Photo img={photos.windowDroppings} alt="" sizes="100vw" className="h-full w-full scale-105 object-cover opacity-40 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/80 to-ink-900" />
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <div data-reveal>
              <Eyebrow index="—" tone="light">
                Sound familiar?
              </Eyebrow>
            </div>
            <h2 data-reveal="words" className="mt-5 font-telugu text-3xl font-bold leading-snug sm:text-5xl">
              <Split parts={["మీ బాల్కనీలో పావురాల సమస్యా?"]} />
              <span className="mt-2 block text-signal-400">
                <Split parts={["ఇక ఆందోళన వద్దు!"]} start={4} />
              </span>
            </h2>
          </div>
          <p data-reveal className="max-w-md text-lg text-white/65 lg:justify-self-end" style={d(120)}>
            Pigeons on your balcony? <span className="font-semibold text-white">No more worries.</span>{" "}
            <span className="hidden sm:inline">Hover</span>
            <span className="sm:hidden">Tap</span> a problem to see the fix.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((x, i) => (
            <div key={x.p} data-reveal="tilt" style={d(i * 90)}>
              <FlipCard
                className="h-[17rem]"
                front={
                  <span className="flex h-[17rem] flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur">
                    <span className="flex items-start justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-signal-400/10 text-signal-400 ring-1 ring-signal-400/25 transition-transform duration-500 group-hover:scale-110">
                        <x.icon className="h-7 w-7" />
                      </span>
                      <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                    </span>
                    <span>
                      <span className="block font-display text-xl font-bold leading-snug">{x.p}</span>
                      <span className="mt-4 inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-signal-400">
                        See the fix ↻
                      </span>
                    </span>
                  </span>
                }
                back={
                  <span className="flex h-[17rem] flex-col justify-between rounded-3xl bg-signal-400 p-6 text-ink-950">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em]">The fix → {x.s}</span>
                    <span className="block font-display text-xl font-bold leading-snug">{x.f}</span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-950 text-signal-400">
                      <SealCheckIcon className="h-6 w-6" />
                    </span>
                  </span>
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Invisible grill ───────────────────────── */

function InvisibleGrill() {
  const features = [
    { icon: ShieldIcon, title: "Strong & durable", text: "Tensioned high-grade steel cables." },
    { icon: EyeIcon, title: "Clear view & open space", text: "No bulky bars between you and the sky." },
    { icon: HomeIcon, title: "Homes & apartments", text: "Balconies, windows and terraces." },
    { icon: ToolsIcon, title: "Professional installation", text: "Precise, even tension, clean finish." },
  ];
  return (
    <section id="invisible-grill" className="grain relative isolate overflow-hidden bg-[linear-gradient(160deg,#0a1033_0%,#0e1116_60%)] py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div data-reveal="scale" className="relative">
          <div className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/10">
            <Photo img={photos.grillView} alt="" aria-hidden="true" sizes="480px" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-md" />
            <div className="absolute inset-0 bg-ink-950/45" />
            <div className="relative px-4 py-6 sm:px-10">
              <GrillStrings />
            </div>
          </div>
          <div className="absolute -bottom-8 -right-3 w-[44%] overflow-hidden rounded-2xl border-4 border-ink-950 shadow-2xl sm:-right-8">
            <div data-tilt>
              <Photo img={photos.grillWindows} sizes="(min-width: 1024px) 22vw, 44vw" className="aspect-square w-full object-cover object-[75%_35%]" />
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 to-transparent p-3 pt-8 font-display text-sm font-bold italic leading-tight sm:text-base">
                Modern homes, <span className="text-signal-400">safer lives.</span>
              </p>
            </div>
          </div>
        </div>

        <div>
          <div data-reveal>
            <Eyebrow index="04" tone="light">
              Invisible grills
            </Eyebrow>
          </div>
          <h2 data-reveal="words" className="mt-5 text-[2.4rem] font-extrabold leading-[1] tracking-[-0.03em] sm:text-6xl">
            <Split parts={["Safety you can", { text: "barely see.", className: "text-signal-400" }]} />
          </h2>
          <p data-reveal className="mt-4 font-telugu text-lg font-bold text-signal-300" style={d(100)}>
            బాల్కనీకి సేఫ్టీ • స్టైలిష్ లుక్
          </p>
          <p data-reveal className="mt-5 max-w-lg text-lg leading-relaxed text-white/65" style={d(150)}>
            Slim, tensioned steel cables replace heavy iron bars. Rigid protection for children and pets — and a balcony that
            still looks open, airy and modern. Go ahead, give the cables a strum.
          </p>
          <ul className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }, i) => (
              <li key={title} data-reveal style={d(i * 80)} className="flex gap-4">
                <span className="draw grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 text-signal-400" style={d(i * 80)}>
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-1 block text-sm text-white/55">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <WhatsAppButton message="Hi Moshi Enterprises, I'd like a quote for an Invisible Grill.">Get a grill quote</WhatsAppButton>
            <TextLink href="/services/invisible-grills/">Invisible grill details</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Why Moshi (bento) ───────────────────────── */

function WhyUs() {
  const tiles = [
    { icon: ShieldIcon, t: "Strong & durable nets", x: "Quality materials that hold up for years, not seasons." },
    { icon: CloudIcon, t: "Weather proof", x: "Built for coastal sun, monsoon rain and sea breeze." },
    { icon: NoBirdIcon, t: "Keeps pigeons & birds away", x: "A lasting fix — no droppings, no nesting." },
    { icon: HomeIcon, t: "Homes & apartments", x: "Balconies, windows, ducts and full facades." },
    { icon: ClockIcon, t: "Long life", x: "Premium quality you install once and forget." },
    { icon: GridIcon, t: "Neat & professional", x: "Tight, tidy fitting. Neat | Strong | Safe." },
  ];
  return (
    <section className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div data-reveal>
            <Eyebrow index="05">Why Moshi</Eyebrow>
          </div>
          <h2 data-reveal="words" className="mt-5 text-[2.3rem] font-extrabold leading-[1] tracking-[-0.03em] text-ink-950 sm:text-6xl">
            <Split parts={["Safe services,", { text: "delivered with quality.", className: "marker" }]} />
          </h2>
          <p data-reveal className="mt-5 font-telugu text-lg font-bold text-ink-600" style={d(120)}>
            నాణ్యతతో సురక్షితమైన సేవలు
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(13rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Big brand tile */}
          <div data-reveal="scale" className="grain relative isolate overflow-hidden rounded-[2rem] bg-ink-950 p-8 text-white sm:col-span-2 lg:row-span-2">
            <Photo img={photos.facadeGrid} alt="" aria-hidden="true" sizes="(min-width: 1024px) 50vw, 100vw" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30 grayscale" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink-950 via-ink-950/85 to-ink-950/40" />
            <div className="bg-net-light absolute inset-0 -z-10" />
            <div className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-signal-400/25 blur-3xl" />
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-white/50">Our promise</p>
            <p className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-7xl">
              Safety.
              <br />
              <span className="text-outline text-white/70">Quality.</span>
              <br />
              <span className="text-signal-400">Trust.</span>
            </p>
            <p className="mt-8 max-w-sm text-white/60">
              Every job gets the same care — whether it&apos;s one window or a twelve-storey facade.
            </p>
          </div>

          {tiles.map(({ icon: Icon, t, x }, i) => (
            <div
              key={t}
              data-reveal="up"
              style={d((i % 4) * 80)}
              className={`group relative overflow-hidden rounded-[2rem] p-7 ${i === 2 ? "bg-signal-400" : "bg-white ring-1 ring-ink-900/[0.07]"}`}
            >
              <span className={`draw grid h-12 w-12 place-items-center rounded-2xl ${i === 2 ? "bg-ink-950 text-signal-400" : "bg-concrete text-ink-950"}`} style={d(i * 90)}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-xl font-bold text-ink-950">{t}</h3>
              <p className={`mt-2 text-[0.95rem] leading-relaxed ${i === 2 ? "text-ink-800" : "text-ink-600"}`}>{x}</p>
              <span className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full border-[18px] border-current opacity-[0.04] transition-transform duration-700 group-hover:scale-150" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Find your fix ───────────────────────── */

function FindYourFix() {
  return (
    <section id="find-your-fix" className="relative overflow-hidden bg-concrete py-24 sm:py-32">
      <div className="bg-net absolute inset-0 opacity-70" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-8">
        <div>
          <div data-reveal>
            <Eyebrow index="06">Find your fix</Eyebrow>
          </div>
          <h2 data-reveal="words" className="mt-5 text-[2.3rem] font-extrabold leading-[1] tracking-[-0.03em] text-ink-950 sm:text-5xl">
            <Split parts={["Not sure what you need?", { text: "Two taps.", className: "marker" }]} />
          </h2>
          <p data-reveal className="mt-5 max-w-md text-lg leading-relaxed text-ink-600" style={d(120)}>
            Tell us the problem and the place. We&apos;ll point you to the right solution and pre-write the WhatsApp message for
            you.
          </p>
          <div data-reveal="tilt" style={d(200)} className="mt-10 hidden max-w-sm lg:block">
            <div data-tilt className="relative overflow-hidden rounded-[1.75rem] shadow-[0_30px_60px_-30px_rgb(14_17_22/0.6)]">
              <Photo img={photos.pigeonLedge} sizes="384px" className="aspect-[4/3] w-full object-cover" />
              <p className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-ink-900 backdrop-blur">
                This one&apos;s looking for a balcony. Not yours.
              </p>
            </div>
          </div>
        </div>
        <div data-reveal="up" style={d(150)}>
          <Quiz />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Work ───────────────────────── */

const galleryItems: GalleryItem[] = [
  { ...images.heroBuilding, label: "Pigeon nets on a high-rise", tag: "Pigeon nets", span: "row-span-2" },
  { ...images.balconySafety, label: "Balcony safety net with a view", tag: "Balcony" },
  { ...images.birdNets, label: "Bird nets on windows & AC", tag: "Bird nets" },
  { ...images.grill, label: "Invisible grill", tag: "Invisible grill", span: "row-span-2 lg:col-span-2" },
  { ...images.balconySunset, label: "Corner balcony at sunset", tag: "Balcony" },
  { ...images.balconyReal, label: "Floor-to-ceiling balcony net", tag: "Balcony", span: "row-span-2" },
  { ...images.clothHanger, label: "Ceiling cloth hanger", tag: "Extras" },
  { ...images.towerNets, label: "Full building netting", tag: "Pigeon nets" },
  { ...images.buildingNets, label: "Premium pigeon nets", tag: "Pigeon nets", span: "row-span-2" },
  { ...images.balconyRailing, label: "Balcony net with railing", tag: "Balcony" },
];

function Work() {
  return (
    <section id="work" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div data-reveal>
              <Eyebrow index="07">Our work</Eyebrow>
            </div>
            <h2 data-reveal="words" className="mt-5 text-[2.6rem] font-extrabold leading-[1] tracking-[-0.03em] text-ink-950 sm:text-7xl">
              <Split parts={["Neat.", "Strong.", { text: "Safe.", className: "marker" }]} />
            </h2>
            <p data-reveal className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ink-600" style={d(100)}>
              <SealCheckIcon className="h-5 w-5 text-ink-950" /> Real installations by our team across Kakinada
            </p>
          </div>
          <p data-reveal className="font-telugu text-lg font-bold text-ink-600" style={d(120)}>
            మీ కుటుంబం మీ భద్రత… మా సేవలతో…
          </p>
        </div>
        <Gallery items={galleryItems} />
        <div data-reveal className="mt-10 flex flex-wrap items-center gap-3 text-sm text-ink-600">
          <span>See more installs on</span>
          {[
            { l: "Instagram", h: site.social.instagram, i: InstagramIcon },
            { l: "YouTube", h: site.social.youtube, i: YouTubeIcon },
            { l: "Facebook", h: site.social.facebook, i: FacebookIcon },
          ].map(({ l, h, i: Icon }) => (
            <a key={l} href={h} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-ink-900 ring-1 ring-ink-900/10 transition hover:-translate-y-0.5 hover:bg-ink-950 hover:text-signal-400">
              <Icon className="h-4 w-4" /> {l}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Areas (radar) ───────────────────────── */

function Areas() {
  const ring = site.areas.filter((a) => a !== "Kakinada City");
  return (
    <section id="areas" className="grain relative isolate overflow-hidden bg-ink-950 py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div data-reveal>
            <Eyebrow index="08" tone="light">
              Areas we serve
            </Eyebrow>
          </div>
          <h2 data-reveal="words" className="mt-5 text-[2.3rem] font-extrabold leading-[1] tracking-[-0.03em] sm:text-6xl">
            <Split parts={["Kakinada", { text: "& around.", className: "text-signal-400" }]} />
          </h2>
          <p data-reveal className="mt-5 max-w-md text-lg text-white/60" style={d(120)}>
            Homes, apartments and commercial buildings across Kakinada city and nearby towns. Don&apos;t see your area? Ask
            us — we probably cover it.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {site.areas.map((a, i) => (
              <li key={a} data-reveal="scale" style={d(i * 40)} className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/80">
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="scale" className="relative mx-auto aspect-square w-full max-w-[30rem]">
          {/* Real satellite view of Kakinada behind the radar (NASA, public domain) */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <Photo img={photos.kakinada} sizes="480px" className="h-full w-full scale-[1.6] object-cover object-[38%_45%] opacity-45 saturate-[0.8]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_30%,rgb(7_9_13/0.9)_72%)]" />
          </div>
          {[1, 0.72, 0.44].map((s) => (
            <div key={s} className="absolute inset-0 m-auto rounded-full border border-white/10" style={{ width: `${s * 100}%`, height: `${s * 100}%` }} />
          ))}
          <div className="absolute inset-0 animate-spin-slow rounded-full [animation-duration:6s] [background:conic-gradient(from_0deg,rgb(255_214_10/0.28),transparent_22%)]" />
          {[0, 1.2, 2.4].map((delay) => (
            <div key={delay} className="absolute inset-0 animate-radar rounded-full border-2 border-signal-400/60" style={{ animationDelay: `${delay}s` }} />
          ))}
          {ring.map((a, i) => {
            const angle = (i / ring.length) * Math.PI * 2 - Math.PI / 2;
            const r = i % 2 ? 36 : 46;
            return (
              <span
                key={a}
                aria-hidden="true"
                className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[0.58rem] uppercase tracking-[0.12em] text-white/70 [text-shadow:0_1px_6px_rgb(0_0_0)] sm:text-[0.65rem]"
                style={{ left: `${50 + Math.cos(angle) * r}%`, top: `${50 + Math.sin(angle) * r}%` }}
              >
                <span className="mr-1 inline-block h-1.5 w-1.5 animate-twinkle rounded-full bg-signal-400" style={{ animationDelay: `${i * 230}ms` }} />
                {a}
              </span>
            );
          })}
          <div aria-hidden="true" className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-signal-400 text-ink-950 shadow-[0_0_60px_rgb(255_214_10/0.6)]">
              <PinIcon className="h-7 w-7" />
            </span>
            <span className="mt-2 font-display text-lg font-extrabold">Kakinada</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

function FaqSection() {
  return (
    <section id="faq" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div data-reveal>
            <Eyebrow index="09">FAQ</Eyebrow>
          </div>
          <h2 data-reveal="words" className="mt-5 text-[2.3rem] font-extrabold leading-[1] tracking-[-0.03em] text-ink-950 sm:text-6xl">
            <Split parts={["Good", { text: "questions.", className: "marker" }]} />
          </h2>
          <p data-reveal className="mt-5 max-w-sm text-ink-600" style={d(120)}>
            Still wondering about something? WhatsApp us a photo of your space — it&apos;s the fastest way to a clear answer.
          </p>
          <div data-reveal className="mt-7" style={d(200)}>
            <TextLink href={whatsappHref("Hi Moshi Enterprises, I have a question.")} external>
              Ask on WhatsApp
            </TextLink>
          </div>
        </div>
        <Faq items={generalFaqs} />
      </div>
    </section>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  const digits = site.phoneDisplay.split("");
  return (
    <section id="contact" className="bg-paper pb-24 sm:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal="tilt" className="grain relative isolate overflow-hidden rounded-[2rem] bg-ink-950 text-white sm:rounded-[2.5rem]">
          <div className="bg-net-light absolute inset-0 -z-10" />
          <div className="absolute -top-32 left-1/4 -z-10 h-80 w-[36rem] rounded-full bg-signal-400/20 blur-[110px]" />
          <div className="grid gap-12 p-7 sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <div className="flex flex-col">
              <Eyebrow index="10" tone="light">
                Secure your space today
              </Eyebrow>
              <h2 className="mt-5 text-[2.4rem] font-extrabold leading-[1] tracking-[-0.03em] sm:text-6xl">
                One call.
                <br />
                <span className="text-signal-400">Total peace of mind.</span>
              </h2>
              <p className="mt-5 font-telugu text-xl font-bold text-signal-300">ఇప్పుడే కాల్ చేయండి</p>

              <a href={telHref} className="group mt-8 inline-flex w-fit font-display text-[2.1rem] font-extrabold tracking-[-0.02em] sm:text-6xl" aria-label={`Call ${site.phoneDisplay}`}>
                {digits.map((c, i) => (
                  <span key={i} className="roll" aria-hidden="true">
                    <span style={{ transitionDelay: `${i * 22}ms` }}>{c === " " ? " " : c}</span>
                    <span style={{ transitionDelay: `${i * 22}ms` }} className="text-signal-400">
                      {c === " " ? " " : c}
                    </span>
                  </span>
                ))}
              </a>

              <ul className="mt-8 space-y-3 text-white/65">
                <li className="flex items-center gap-3">
                  <PinIcon className="h-5 w-5 text-signal-400" /> {site.area}
                </li>
                <li className="flex items-center gap-3">
                  <ShieldIcon className="h-5 w-5 text-signal-400" /> Free quote · Neat, professional installation
                </li>
              </ul>
              <div className="mt-auto flex gap-2.5 pt-10">
                {[
                  { l: "Instagram", h: site.social.instagram, i: InstagramIcon },
                  { l: "YouTube", h: site.social.youtube, i: YouTubeIcon },
                  { l: "Facebook", h: site.social.facebook, i: FacebookIcon },
                ].map(({ l, h, i: Icon }) => (
                  <a key={l} href={h} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on ${l}`} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition hover:-translate-y-1 hover:border-signal-400 hover:bg-signal-400 hover:text-ink-950">
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 backdrop-blur sm:p-8">
              <p className="font-display text-2xl font-bold">Get a free quote</p>
              <p className="mb-6 mt-1 text-sm text-white/55">Fill this in and we&apos;ll continue on WhatsApp.</p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Page ───────────────────────── */

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(generalFaqs)} />
      <Hero />
      <Marquee />
      <Statement />
      <Services />
      <Problems />
      <InstallStory />
      <InvisibleGrill />
      <WhyUs />
      <FindYourFix />
      <Work />
      <Areas />
      <FaqSection />
      <Contact />
    </>
  );
}
