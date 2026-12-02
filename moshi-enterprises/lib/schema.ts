import { absoluteUrl, site } from "./site";
import { services, type Faq, type Service } from "./services";

const businessId = absoluteUrl("/#business");

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: site.name,
    alternateName: "Moshi Enterprises Kakinada",
    slogan: site.tagline,
    description:
      "Pigeon nets, balcony safety nets, bird nets and invisible grills for homes, apartments and commercial buildings in Kakinada and surrounding areas.",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image.jpg"),
    telephone: `+91${site.phone}`,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    areaServed: [
      { "@type": "City", name: site.city },
      ...site.areas.filter((a) => a !== "Kakinada City").map((name) => ({ "@type": "Place", name })),
    ],
    sameAs: Object.values(site.social).filter(Boolean),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+91${site.phone}`,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Telugu"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Safety nets & invisible grills",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/services/${s.slug}/`) },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: absoluteUrl("/"),
    name: site.name,
    inLanguage: "en-IN",
    publisher: { "@id": businessId },
  };
}

export function serviceSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`/services/${s.slug}/#service`),
    name: `${s.name} in ${site.city}`,
    serviceType: s.name,
    description: s.metaDescription,
    url: absoluteUrl(`/services/${s.slug}/`),
    image: absoluteUrl(s.image.src),
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: site.city },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
