import type { Metadata } from "next";
import { HoverList } from "@/components/HoverList";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { Split, d } from "@/components/motion/Split";
import { CallButton, Eyebrow, WhatsAppButton } from "@/components/ui";
import { breadcrumbSchema } from "@/lib/schema";
import { photos, services } from "@/lib/services";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Pigeon Nets, Safety Nets, Bird Nets & Invisible Grills in Kakinada",
  description:
    "Explore Moshi Enterprises' services in Kakinada: pigeon nets, balcony safety nets, bird nets and invisible grills for homes, apartments and buildings. Free quote on WhatsApp.",
  alternates: { canonical: "/services/" },
  openGraph: { url: "/services/", title: `Services — ${site.name}` },
};

export default function ServicesIndex() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.name,
              url: absoluteUrl(`/services/${s.slug}/`),
            })),
          },
        ]}
      />
      <section className="grain relative isolate overflow-hidden bg-ink-950 pb-20 pt-32 text-white sm:pt-40">
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[55%]" aria-hidden="true">
          <Photo img={photos.towers} alt="" priority sizes="(min-width: 1024px) 55vw, 100vw" className="h-full w-full object-cover opacity-50 lg:opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/70 to-ink-950/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/40" />
        </div>
        <div className="bg-net-light absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_30%_20%,#000_20%,transparent_70%)]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="fade-now">
            <Eyebrow tone="light">Services · {site.city}</Eyebrow>
          </div>
          <h1 className="split-now mt-6 max-w-4xl text-[2.8rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
            <Split parts={["Nets & grills,", { text: "done properly.", className: "text-signal-400" }]} />
          </h1>
          <p className="fade-now mt-6 max-w-xl text-lg text-white/65" style={d(500)}>
            Four services for homes, apartments and buildings across {site.area.toLowerCase().replace("kakinada", "Kakinada")}. Pick one to see
            how it works, where it fits and what people usually ask.
          </p>
          <div className="fade-now mt-9 flex flex-col gap-3 sm:flex-row" style={d(650)}>
            <WhatsAppButton>Get a free quote</WhatsAppButton>
            <CallButton />
          </div>
        </div>
      </section>
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HoverList items={services} />
        </div>
      </section>
    </>
  );
}
