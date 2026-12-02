import Link from "next/link";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon, YouTubeIcon } from "./Icons";
import { services } from "@/lib/services";
import { site, telHref, whatsappHref } from "@/lib/site";

export function Footer() {
  const socials = [
    { label: "Facebook", href: site.social.facebook, icon: FacebookIcon },
    { label: "Instagram", href: site.social.instagram, icon: InstagramIcon },
    { label: "YouTube", href: site.social.youtube, icon: YouTubeIcon },
  ];
  return (
    <footer className="grain relative isolate overflow-hidden bg-ink-950 pb-28 pt-20 text-white sm:pb-12">
      <div className="bg-net-light absolute inset-0 -z-10 opacity-50" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="group inline-block" aria-label={`${site.name} — home`}>
              <Logo />
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">
              Pigeon nets, balcony safety nets, bird nets and invisible grills for homes, apartments and buildings across{" "}
              {site.area.toLowerCase().replace("kakinada", "Kakinada")}.
            </p>
            <p className="mt-4 font-telugu text-sm font-semibold text-signal-400">{site.teluguTagline}</p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${label}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/75 transition duration-300 hover:-translate-y-1 hover:border-signal-400 hover:bg-signal-400 hover:text-ink-950"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-white/40">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} className="text-white/75 transition hover:pl-1 hover:text-signal-400">
                    {s.name} in {site.city}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services/" className="text-white/75 transition hover:pl-1 hover:text-signal-400">
                  All services
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-white/40">Areas we serve</h2>
            <ul className="mt-5 flex flex-wrap gap-1.5 text-xs text-white/65">
              {site.areas.map((a) => (
                <li key={a} className="rounded-full border border-white/10 px-2.5 py-1">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[0.7rem] uppercase tracking-[0.24em] text-white/40">Contact</h2>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li>
                <a href={telHref} className="flex items-center gap-3 transition hover:text-signal-400">
                  <PhoneIcon className="h-4 w-4 text-signal-400" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-signal-400">
                  <WhatsAppIcon className="h-4 w-4 text-signal-400" />
                  WhatsApp us
                </a>
              </li>
              <li className="flex items-center gap-3">
                <PinIcon className="h-4 w-4 text-signal-400" />
                {site.area}
              </li>
            </ul>
          </div>
        </div>

        {/* Giant wordmark — outline that fills with yellow as it scrolls in */}
        <div className="relative mt-20 select-none" aria-hidden="true">
          <p className="text-outline font-display text-[23vw] font-extrabold leading-[0.8] tracking-[-0.05em] text-white/15 lg:text-[16.5rem]">
            moshi.
          </p>
          <p data-reveal="clip-x" className="absolute inset-0 font-display text-[23vw] font-extrabold leading-[0.8] tracking-[-0.05em] text-signal-400 lg:text-[16.5rem]">
            <span className="block [transition-duration:2.4s!important]">moshi.</span>
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.tagline}.{" "}
            <Link href="/credits/" className="underline-offset-4 hover:text-white hover:underline">
              Image credits
            </Link>
          </p>
          <p className="font-telugu">నాణ్యతతో సురక్షితమైన సేవలు</p>
        </div>
      </div>
    </footer>
  );
}
