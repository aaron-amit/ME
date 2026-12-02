import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/Photo";
import { BirdIcon } from "@/components/Icons";
import { photos, services } from "@/lib/services";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink-950 py-32 text-white">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Photo img={photos.pigeonsFlying} alt="" sizes="100vw" className="h-full w-full object-cover opacity-25 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/80 to-ink-950" />
      </div>
      <div className="mx-auto max-w-3xl px-4 text-center">
        <p className="flex items-center justify-center font-display text-[9rem] font-extrabold leading-none tracking-[-0.06em] text-signal-400 sm:text-[13rem]">
          4
          <span className="mx-2 inline-grid h-[0.8em] w-[0.8em] animate-float place-items-center rounded-full bg-signal-400 text-ink-950">
            <BirdIcon className="h-[0.5em] w-[0.5em]" weight="fill" />
          </span>
          4
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold sm:text-5xl">This one flew the coop.</h1>
        <p className="mx-auto mt-4 max-w-md text-white/60">
          The page you&apos;re looking for isn&apos;t here — unlike pigeons, we can&apos;t net it back. Try one of these instead:
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          <li>
            <Link href="/" className="inline-block rounded-full bg-signal-400 px-5 py-2.5 font-semibold text-ink-950">
              Home
            </Link>
          </li>
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}/`} className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-white/85 transition hover:border-signal-400">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
