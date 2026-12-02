/**
 * Single source of truth for business details. Everything — copy, schema.org data,
 * sitemap, footer — reads from here, so update facts once.
 */
export const site = {
  name: "Moshi Enterprises",
  shortName: "Moshi",
  tagline: "Safety • Quality • Trust",
  teluguTagline: "మీ ఇంటి భద్రత మా బాధ్యత",
  /**
   * Live domain — used for canonical URLs, sitemap, Open Graph and JSON-LD.
   * Set NEXT_PUBLIC_SITE_URL at build time (e.g. https://www.moshienterprises.in).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.moshienterprises.in").replace(/\/$/, ""),
  phone: "9502235281",
  phoneDisplay: "+91 95022 35281",
  city: "Kakinada",
  region: "Andhra Pradesh",
  area: "Kakinada & Surrounding Areas",
  geo: { lat: 16.9891, lng: 82.2475 },
  social: {
    facebook: "https://www.facebook.com/share/1DdZACqog8/",
    instagram: "https://www.instagram.com/moshi_enterprises",
    youtube: "https://www.youtube.com/@mosheenterprises",
  },
  /** Localities shown in "Areas we serve". Confirm the outer towns with the client before launch. */
  areas: [
    "Kakinada City",
    "Sarpavaram",
    "Ramanayyapeta",
    "Jagannaickpur",
    "Gandhinagar",
    "Suryaraopeta",
    "Bhanugudi",
    "Turangi",
    "Indrapalem",
    "Vakalapudi",
    "Madhavapatnam",
    "Samalkot",
    "Pithapuram",
    "Peddapuram",
  ],
};

export const telHref = `tel:+91${site.phone}`;

export const whatsappHref = (
  message = "Hi Moshi Enterprises, I'd like to know more about your nets and invisible grills."
) => `https://wa.me/91${site.phone}?text=${encodeURIComponent(message)}`;

export const absoluteUrl = (path = "/") => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
