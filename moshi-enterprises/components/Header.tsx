"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ArrowUpRightIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { services } from "@/lib/services";
import { site, telHref, whatsappHref } from "@/lib/site";

const links = [
  { href: "/#services", id: "services", label: "Services" },
  { href: "/#how-it-works", id: "how-it-works", label: "Process" },
  { href: "/#invisible-grill", id: "invisible-grill", label: "Invisible Grill" },
  { href: "/#work", id: "work", label: "Our Work" },
  { href: "/#faq", id: "faq", label: "FAQ" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Solid on scroll, tuck away while scrolling down, return on scroll up
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 400);
        last = y;
      }
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view (home page only)
  useEffect(() => {
    if (pathname !== "/") return setActive("");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const solid = scrolled || open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-out-expo)] ${
        hidden && !open ? "-translate-y-full" : ""
      } ${solid ? "bg-ink-950/80 shadow-[0_10px_40px_-20px_rgb(0_0_0/0.7)] backdrop-blur-xl" : ""}`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-500 sm:px-6 lg:px-8 ${scrolled ? "h-16" : "h-20"}`}>
        <Link href="/" aria-label={`${site.name} — home`} className="group">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur lg:flex" aria-label="Main">
          {links.map((l) =>
            l.id === "services" ? (
              <div key={l.id} className="group/dd relative">
                <Link
                  href={l.href}
                  className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active === l.id ? "bg-signal-400 text-ink-950" : "text-white/75 hover:text-white"
                  }`}
                >
                  {l.label}
                  <span className="ml-1 inline-block text-[0.6rem] transition-transform duration-300 group-hover/dd:rotate-180">▾</span>
                </Link>
                <div className="invisible absolute left-1/2 top-full w-[22rem] -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover/dd:visible group-hover/dd:translate-y-0 group-hover/dd:opacity-100 group-focus-within/dd:visible group-focus-within/dd:translate-y-0 group-focus-within/dd:opacity-100">
                  <ul className="overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 p-2 shadow-2xl backdrop-blur-xl">
                    {services.map((s, i) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}/`}
                          className="group/item flex items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-colors hover:bg-white/[0.06]"
                        >
                          <span>
                            <span className="font-mono text-[0.65rem] text-signal-400">0{i + 1}</span>
                            <span className="ml-3 text-sm font-semibold text-white">{s.name}</span>
                            <span className="mt-0.5 block pl-7 text-xs text-white/50">{s.kicker}</span>
                          </span>
                          <ArrowUpRightIcon className="h-4 w-4 text-white/40 transition-all duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-signal-400" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={l.id}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === l.id ? "bg-signal-400 text-ink-950" : "text-white/75 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref}
            data-magnetic
            className="hidden items-center gap-2 rounded-full bg-signal-400 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-shadow hover:shadow-[0_8px_30px_-6px_rgb(255_214_10/0.8)] sm:flex"
          >
            <PhoneIcon className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 rounded bg-current transition duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 right-0 h-0.5 rounded bg-current transition-all duration-300 ${open ? "w-5 -translate-y-[5px] -rotate-45" : "w-3"}`} />
            </span>
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu — full-height panel with staggered links (outside <header> so its
          backdrop-filter doesn't become the containing block for this fixed panel) */}
      <div
        id="mobile-nav"
        className={`fixed inset-x-0 bottom-0 top-0 z-[45] bg-ink-950 pt-[calc(4rem+env(safe-area-inset-top))] transition-[clip-path] duration-700 ease-[var(--ease-out-expo)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
        aria-hidden={!open}
      >
        <div className="bg-net-light absolute inset-0 opacity-60" />
        <nav className="relative flex h-full flex-col overflow-y-auto px-5 pb-8 pt-4" aria-label="Mobile">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-white/40">Services</p>
          <ul className="mt-2">
            {services.map((s, i) => (
              <li
                key={s.slug}
                className={`transition-all duration-700 ease-[var(--ease-out-expo)] ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={`/services/${s.slug}/`}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="flex items-baseline gap-3 border-b border-white/10 py-3.5 font-display text-[1.65rem] font-bold text-white"
                >
                  <span className="font-mono text-xs text-signal-400">0{i + 1}</span>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {links.slice(1).map((l, i) => (
              <li
                key={l.id}
                className={`transition-all duration-700 ${open ? "opacity-100" : "opacity-0"}`}
                style={{ transitionDelay: open ? `${400 + i * 50}ms` : "0ms" }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="block rounded-full border border-white/15 px-4 py-2 text-sm text-white/80"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-center gap-2 rounded-2xl bg-signal-400 py-4 font-semibold text-ink-950"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp for a free quote
            </a>
            <a
              href={telHref}
              tabIndex={open ? 0 : -1}
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 py-4 font-semibold text-white"
            >
              <PhoneIcon className="h-5 w-5 text-signal-400" /> Call {site.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
