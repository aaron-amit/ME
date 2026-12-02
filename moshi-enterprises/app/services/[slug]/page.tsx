import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { GrillStrings } from "@/components/home/GrillStrings";
import { JsonLd } from "@/components/JsonLd";
import { ArrowUpRightIcon, CheckIcon, PhoneIcon } from "@/components/Icons";
import { Split, d } from "@/components/motion/Split";
import { CallButton, Eyebrow, WhatsAppButton } from "@/components/ui";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { getService, services } from "@/lib/services";
import { site, telHref, whatsappHref } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const url = `/services/${s.slug}/`;
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    keywords: s.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${s.name} in ${site.city} — ${site.name}`,
      description: s.metaDescription,
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: `${site.name} — ${s.name}` }],
    },
    twitter: { card: "summary_large_image", title: `${s.name} in ${site.city} — ${site.name}`, description: s.metaDescription },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const index = services.findIndex((x) => x.slug === s.slug);
  const related = services.filter((x) => x.slug !== s.slug);
  const enquiry = `Hi Moshi Enterprises, I'm interested in ${s.name}. Please share a quote.`;

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(s),
          faqSchema(s.faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: s.name, path: `/services/${s.slug}/` },
          ]),
        ]}
      />

      {/* Hero */}
      <section className="grain relative isolate overflow-hidden bg-ink-950 pb-20 pt-28 text-white sm:pt-36 lg:pb-28">
        <div className="bg-net-light absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_20%_30%,#000_20%,transparent_70%)]" />
        <p
          data-parallax="0.25"
          aria-hidden="true"
          className="text-outline pointer-events-none absolute -right-6 top-16 -z-10 select-none font-display text-[16rem] font-extrabold leading-none text-white/10 sm:text-[24rem]"
        >
          0{index + 1}
        </p>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="fade-now">
              <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/45">
                <li>
                  <Link href="/" className="hover:text-signal-400">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/services/" className="hover:text-signal-400">
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-signal-400">
                  {s.name}
                </li>
              </ol>
            </nav>
            <p className="fade-now mt-6 font-telugu text-lg font-bold text-signal-300" style={d(100)}>
              {s.telugu}
            </p>
            <h1 className="split-now mt-3 text-[2.7rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-7xl">
              <Split parts={[s.name]} />
              <span className="block text-signal-400">
                <Split parts={[`in ${site.city}.`]} start={s.name.split(" ").length} />
              </span>
            </h1>
            <p className="fade-now mt-6 max-w-xl text-lg leading-relaxed text-white/65" style={d(500)}>
              {s.promise}
            </p>
            <div className="fade-now mt-9 flex flex-col gap-3 sm:flex-row" style={d(650)}>
              <WhatsAppButton message={enquiry}>Get a free quote</WhatsAppButton>
              <CallButton />
            </div>
          </div>
          <div className="fade-now relative" style={d(300)}>
            <div data-tilt className="relative overflow-hidden rounded-[2rem] ring-1 ring-white/10">
              <Photo img={s.image} priority sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3.4] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 font-display text-xl font-bold">{s.kicker}</p>
            </div>
            <div className="absolute -left-3 -top-5 animate-float rounded-2xl bg-signal-400 px-4 py-3 text-ink-950 shadow-2xl sm:-left-8">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em]">Moshi standard</p>
              <p className="font-display text-sm font-bold">Neat · Strong · Safe</p>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + at a glance */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
          <div>
            <div data-reveal>
              <Eyebrow index="01">Overview</Eyebrow>
            </div>
            <h2 data-reveal="words" className="mt-5 text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950 sm:text-5xl">
              <Split parts={[`About our ${s.name.toLowerCase()} in`, { text: `${site.city}.`, className: "marker" }]} />
            </h2>
            <p data-reveal style={d(60)} className="mt-6 max-w-2xl font-display text-xl font-semibold leading-snug text-ink-950 sm:text-2xl">
              {s.summary}
            </p>
            {s.intro.map((p, i) => (
              <p key={i} data-reveal style={d(100 + i * 80)} className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-600">
                {p}
              </p>
            ))}
          </div>
          <aside data-reveal="right" className="self-start rounded-[2rem] bg-ink-950 p-7 text-white lg:sticky lg:top-28">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-white/45">At a glance</p>
            <ul className="mt-5 space-y-3.5">
              {s.benefits.map((b) => (
                <li key={b.title} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-signal-400 text-ink-950">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {b.title}
                </li>
              ))}
            </ul>
            <a href={telHref} className="mt-7 flex items-center justify-center gap-2 rounded-2xl bg-signal-400 py-3.5 font-semibold text-ink-950 transition hover:shadow-[0_10px_30px_-8px_rgb(255_214_10/0.8)]">
              <PhoneIcon className="h-4 w-4" /> {site.phoneDisplay}
            </a>
          </aside>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-concrete py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal>
            <Eyebrow index="02">Why it works</Eyebrow>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.benefits.map((b, i) => (
              <div key={b.title} data-reveal="tilt" style={d(i * 90)}>
                <div className="group h-full rounded-[1.75rem] bg-white p-7 ring-1 ring-ink-900/5 transition duration-500 hover:-translate-y-1.5 hover:bg-ink-950 hover:text-white">
                  <span className="font-mono text-sm text-ink-400 group-hover:text-signal-400">0{i + 1}</span>
                  <h3 className="mt-10 font-display text-2xl font-bold">{b.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-600 transition-colors group-hover:text-white/65">{b.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-[0.5fr_1.5fr] lg:items-center">
            <h2 data-reveal className="font-display text-2xl font-bold text-ink-950 sm:text-3xl">Where we install</h2>
            <ul className="flex flex-wrap gap-2.5">
              {s.uses.map((u, i) => (
                <li key={u} data-reveal="scale" style={d(i * 50)} className="rounded-full bg-paper px-4 py-2.5 font-medium text-ink-800 ring-1 ring-ink-900/10">
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive / gallery */}
      {s.slug === "invisible-grills" ? (
        <section className="bg-[linear-gradient(160deg,#0a1033,#0e1116)] py-20 text-white sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <Eyebrow index="03" tone="light">
                Feel the tension
              </Eyebrow>
              <h2 data-reveal="words" className="mt-5 text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl">
                <Split parts={["Slim cables.", { text: "Serious strength.", className: "text-signal-400" }]} />
              </h2>
              <p data-reveal className="mt-5 max-w-md text-lg text-white/65">
                Each cable is held under tension between strong rails, so it springs back instead of sagging. Sweep across them to see.
              </p>
            </div>
            <div data-reveal="scale" className="rounded-[2rem] bg-white/[0.04] p-4 ring-1 ring-white/10 sm:p-8">
              <GrillStrings />
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-paper py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div data-reveal className="mb-10">
              <Eyebrow index="03">Recent installs</Eyebrow>
            </div>
            <Gallery filters={false} items={s.gallery.map((g, i) => ({ ...g, label: g.alt, tag: s.name, span: i === 0 ? "row-span-2" : undefined }))} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <div data-reveal>
              <Eyebrow index="04">FAQ</Eyebrow>
            </div>
            <h2 data-reveal="words" className="mt-5 text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-ink-950 sm:text-5xl">
              <Split parts={[`${s.name}:`, { text: "your questions.", className: "marker" }]} />
            </h2>
          </div>
          <Faq items={s.faqs} />
        </div>
      </section>

      {/* CTA band */}
      <section className="relative overflow-hidden bg-signal-400 py-20 text-ink-950 sm:py-24">
        <div className="bg-net absolute inset-0 opacity-60" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <h2 data-reveal="words" className="max-w-2xl text-4xl font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl">
            <Split parts={["Ready when", "you are."]} />
          </h2>
          <div data-reveal className="flex flex-col gap-3 sm:flex-row">
            <a href={whatsappHref(enquiry)} target="_blank" rel="noopener noreferrer" data-magnetic className="inline-flex h-14 items-center justify-center rounded-full bg-ink-950 px-7 font-semibold text-white">
              WhatsApp for a quote
            </a>
            <CallButton tone="light" />
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal>
            <Eyebrow>Also from Moshi</Eyebrow>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {related.map((r, i) => (
              <div key={r.slug} data-reveal style={d(i * 90)}>
                <Link href={`/services/${r.slug}/`} className="group block overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ink-900/5">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Photo img={r.image} sizes="(min-width: 768px) 33vw, 100vw" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-110" />
                  </div>
                  <div className="flex items-center justify-between gap-4 p-6">
                    <span>
                      <span className="block font-display text-xl font-bold text-ink-950">{r.name}</span>
                      <span className="mt-1 block text-sm text-ink-600">{r.kicker}</span>
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink-950 text-signal-400 transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRightIcon className="h-5 w-5" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
