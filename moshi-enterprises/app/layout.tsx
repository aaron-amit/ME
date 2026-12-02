import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, DM_Sans, Noto_Sans_Telugu } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingContact } from "@/components/FloatingContact";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { JsonLd } from "@/components/JsonLd";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-src", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono-src", display: "swap" });
const telugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-telugu-src",
  display: "swap",
  preload: false,
});

const description =
  "Pigeon nets, balcony safety nets, bird nets and invisible grills in Kakinada & surrounding areas. Strong, weather-proof and neatly installed. Free quote — call or WhatsApp 95022 35281.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Pigeon Nets, Balcony Safety Nets & Invisible Grills in Kakinada | Moshi Enterprises",
    template: "%s | Moshi Enterprises",
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Home improvement",
  keywords: [
    "pigeon nets Kakinada",
    "balcony safety nets Kakinada",
    "bird nets Kakinada",
    "invisible grill Kakinada",
    "anti bird net",
    "child safety net balcony",
    "pigeon net installation near me",
    "Moshi Enterprises",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: "/",
    title: "Moshi Enterprises — Pigeon Nets & Invisible Grills in Kakinada",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Moshi Enterprises — Pigeon Nets & Invisible Grills in Kakinada",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: true },
  other: {
    "geo.region": "IN-AP",
    "geo.placename": site.city,
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1116",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${mono.variable} ${telugu.variable}`} suppressHydrationWarning>
      <head>
        {/* Enable reveal-on-scroll styles only when JS + IntersectionObserver exist, so content is never stuck hidden */}
        <script dangerouslySetInnerHTML={{ __html: "if('IntersectionObserver' in window)document.documentElement.classList.add('js')" }} />
        <JsonLd data={[businessSchema(), websiteSchema()]} />
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-signal-400 px-4 py-2 font-semibold text-ink-950 transition focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        {/* overflow-x-clip here (not just on body) so slide-in reveals can never widen the mobile viewport */}
        <main id="main" className="overflow-x-clip">
          {children}
        </main>
        <Footer />
        <FloatingContact />
        <MotionRoot />
      </body>
    </html>
  );
}
