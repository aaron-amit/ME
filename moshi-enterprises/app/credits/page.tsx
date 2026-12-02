import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { ArrowUpRightIcon } from "@/components/Icons";
import credits from "@/lib/credits.json";
import photoMeta from "@/lib/photos.json";
import type { Img } from "@/lib/services";

export const metadata: Metadata = {
  title: "Image credits",
  description: "Credits and licences for the photography used on the Moshi Enterprises website.",
  alternates: { canonical: "/credits/" },
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-ink-950 pb-16 pt-32 text-white sm:pt-40">
        <div className="bg-net-light absolute inset-0 -z-10 opacity-60" />
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-6xl">
            Image <span className="text-signal-400">credits</span>
          </h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-white/65">
            Installation photos in our gallery are our own work. The supporting photography below comes from Wikimedia Commons
            and is used under the licences listed. Images were resized, cropped and converted to WebP for the web; adaptations
            of CC&nbsp;BY-SA works are shared under the same licence. Icons by{" "}
            <a href="https://phosphoricons.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-signal-400 underline underline-offset-4">
              Phosphor Icons
            </a>{" "}
            (MIT).
          </p>
        </div>
      </section>
      <section className="bg-paper pb-24 pt-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ul className="grid gap-4 sm:grid-cols-2">
            {credits.map((c) => {
              const m = photoMeta[c.name as keyof typeof photoMeta];
              const img: Img = { src: `/images/photos/${c.name}.webp`, w: m.w, h: m.h, blur: m.blur, alt: c.title };
              return (
                <li key={c.name} className="flex gap-4 rounded-2xl bg-white p-3 ring-1 ring-ink-900/5">
                  <Photo img={img} sizes="112px" className="h-24 w-28 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 py-1 text-sm">
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1 font-semibold text-ink-950 hover:underline">
                      <span className="line-clamp-2">{c.title}</span>
                      <ArrowUpRightIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    </a>
                    <p className="mt-1 truncate text-ink-600">by {c.author}</p>
                    <p className="mt-1">
                      {c.licenseUrl ? (
                        <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-ink-500 underline underline-offset-2">
                          {c.license}
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-ink-500">{c.license}</span>
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <Link href="/" className="mt-12 inline-block font-semibold text-ink-950 underline underline-offset-4">
            ← Back to home
          </Link>
        </div>
      </section>
    </>
  );
}
