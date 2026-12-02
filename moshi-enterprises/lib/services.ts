import photoMeta from "./photos.json";

export type Img = { src: string; w: number; h: number; alt: string; blur?: string };
export type Faq = { q: string; a: string };

type PhotoName = keyof typeof photoMeta;

/** High-resolution licensed photos (see /credits). Served responsively via lib/image-loader.ts. */
const photo = (name: PhotoName, alt: string): Img => ({
  src: `/images/photos/${name}.webp`,
  w: photoMeta[name].w,
  h: photoMeta[name].h,
  blur: photoMeta[name].blur,
  alt,
});

export const photos = {
  balconiesNetting: photo("balconies-bird-netting", "Apartment balconies enclosed with fine, near-invisible bird netting"),
  balconyNetView: photo("balcony-net-view", "Netted apartment balcony with an open view of the hills"),
  birdStopped: photo("bird-stopped-by-net", "A bird stopped at a balcony net, unable to get inside"),
  grillView: photo("invisible-grill-view", "High-rise balcony fitted with an invisible grill — slim steel cables with an open city view"),
  grillWindows: photo("invisible-grill-windows", "Apartment windows protected by invisible grills with fine vertical steel cables"),
  pigeonsFlying: photo("pigeons-flying-apartments", "Flock of pigeons circling an apartment building"),
  windowDroppings: photo("window-sill-droppings", "Window sill covered in pigeon droppings and nesting debris"),
  pigeonLedge: photo("pigeon-on-ledge", "Rock pigeon perched on a building ledge"),
  kakinada: photo("kakinada-satellite", "Satellite view of Kakinada city and its coastline"),
  towers: photo("highrise-towers", "Modern high-rise residential towers in India"),
  towerAc: photo("tower-ac-units", "Residential tower with balconies, windows and AC outdoor units"),
  facadeGrid: photo("apartment-facade-grid", "Dense apartment facade with rows of balconies"),
};

export type Service = {
  slug: string;
  name: string;
  /** Short label used in nav chips */
  short: string;
  telugu: string;
  kicker: string;
  /** One-line value proposition */
  promise: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  image: Img;
  gallery: Img[];
  intro: string[];
  benefits: { title: string; text: string }[];
  uses: string[];
  faqs: Faq[];
};

export const images = {
  heroBuilding: { src: "/images/hero-building.webp", w: 298, h: 470, alt: "High-rise apartment block in Kakinada fitted with white pigeon nets on every balcony" },
  // Only change from the original version: an apt invisible-grill photo (CC BY-SA 4.0 — credited on /credits)
  grill: { src: "/images/invisible-grill-view.webp", w: 1280, h: 1280, alt: "High-rise balcony fitted with an invisible grill — slim steel cables with an open city view" },
  pigeons: { src: "/images/pigeons.webp", w: 280, h: 108, alt: "Pigeons perched on an open balcony railing" },
  buildingNets: { src: "/images/building-nets.webp", w: 248, h: 224, alt: "Apartment facade covered with premium pigeon nets" },
  balconySafety: { src: "/images/balcony-safety.webp", w: 295, h: 190, alt: "Long apartment balcony secured with a safety net and city view" },
  birdNets: { src: "/images/bird-nets.webp", w: 282, h: 192, alt: "Bird nets fitted over windows and an AC outdoor unit" },
  clothHanger: { src: "/images/cloth-hanger.webp", w: 256, h: 200, alt: "Ceiling-mounted cloth drying hanger installed in a utility balcony" },
  balconySunset: { src: "/images/balcony-sunset.webp", w: 288, h: 165, alt: "Corner balcony with a safety net overlooking the city at sunset" },
  towerNets: { src: "/images/tower-nets.webp", w: 290, h: 168, alt: "Apartment tower with pigeon nets installed on every floor" },
  balconyRailing: { src: "/images/balcony-railing.webp", w: 260, h: 172, alt: "Balcony railing enclosed with a white safety net" },
  balconyReal: { src: "/images/balcony-real.webp", w: 225, h: 478, alt: "Floor-to-ceiling balcony safety net installed by Moshi Enterprises" },
} satisfies Record<string, Img>;

export const services: Service[] = [
  {
    slug: "pigeon-nets",
    name: "Pigeon Nets",
    short: "Pigeon Nets",
    telugu: "పావురాల సమస్యకు పరిష్కారం",
    kicker: "No more droppings. No more nesting.",
    promise: "Keep pigeons out of balconies, ducts and building faces — for good.",
    summary:
      "High-strength, weather-proof netting that stays taut, blends into your facade and ends the daily clean-up.",
    metaTitle: "Pigeon Nets in Kakinada — Balcony & Building Pigeon Netting",
    metaDescription:
      "Professional pigeon net installation in Kakinada. Durable, weather-proof nets for balconies, ducts, windows and full building faces. Free quote on WhatsApp — 95022 35281.",
    keywords: ["pigeon nets Kakinada", "pigeon net installation", "anti bird net for balcony", "pigeon netting near me", "pigeon nets for apartments"],
    image: photos.balconiesNetting,
    gallery: [images.heroBuilding, images.towerNets, images.buildingNets],
    intro: [
      "Pigeons love the ledges, ducts and balconies of apartment blocks. The result is droppings on every surface, nests in the AC duct, feathers in the laundry and a balcony nobody wants to sit in.",
      "Our pigeon nets close those gaps with a fine, tough mesh that is fixed neatly to your walls and frames. Light, air and the view still come through — the birds simply can't.",
    ],
    benefits: [
      { title: "Strong & durable", text: "High-strength mesh that stays taut instead of sagging after one monsoon." },
      { title: "Weather proof", text: "Built to handle strong sun, rain and coastal Kakinada winds." },
      { title: "Long life", text: "Premium material you install once and stop thinking about." },
      { title: "Barely visible", text: "Fine white or transparent mesh that blends into the building." },
    ],
    uses: ["Open balconies", "Utility & wash areas", "AC ducts & shafts", "Window ledges", "Full building facades", "Staircase openings"],
    faqs: [
      {
        q: "Will pigeon nets block air or light?",
        a: "No. The mesh is open and fine, so breeze and daylight pass straight through. Most people stop noticing the net within a few days.",
      },
      {
        q: "Can you net an entire apartment building?",
        a: "Yes. We regularly net full facades floor by floor, including ducts and shafts, so pigeons can't simply move to the next ledge.",
      },
      {
        q: "What if pigeons are already nesting?",
        a: "Tell us when you call. We plan the installation so the area is cleared before the net goes up, then seal every gap.",
      },
    ],
  },
  {
    slug: "balcony-safety-nets",
    name: "Balcony Safety Nets",
    short: "Balcony Safety",
    telugu: "మీ కుటుంబం మీ భద్రత",
    kicker: "Peace of mind for every floor.",
    promise: "Secure open balconies for children and pets — without losing the breeze or the view.",
    summary:
      "Strong safety netting for balconies, windows and terraces that adds a protective barrier while keeping your home open.",
    metaTitle: "Balcony Safety Nets in Kakinada — Child & Pet Safety Nets",
    metaDescription:
      "Balcony safety nets in Kakinada for homes and apartments. Strong, durable nets that protect children and pets while keeping the view open. Call or WhatsApp 95022 35281.",
    keywords: ["balcony safety nets Kakinada", "child safety net balcony", "pet safety net", "balcony net installation", "safety nets for apartments"],
    image: photos.balconyNetView,
    gallery: [images.balconySafety, images.balconySunset, images.balconyRailing, images.balconyReal],
    intro: [
      "An open balcony on the fifth floor is a beautiful thing — until there's a toddler, a curious cat or a dropped phone in the picture.",
      "Balcony safety nets add a strong, continuous barrier from railing to ceiling. You keep the sunset, the breeze and the open feel; you lose the constant worry.",
    ],
    benefits: [
      { title: "Family-first safety", text: "A protective barrier that helps keep kids, pets and belongings on the right side." },
      { title: "View stays open", text: "Fine mesh that frames the view instead of blocking it." },
      { title: "Strong fixing", text: "Anchored into walls and frames so the net holds its shape." },
      { title: "For homes & apartments", text: "Balconies, sit-outs, windows, terraces and staircases." },
    ],
    uses: ["High-rise balconies", "Children's rooms & windows", "Sit-outs & terraces", "Staircase gaps", "Duplex openings", "Pet-friendly homes"],
    faqs: [
      {
        q: "Are balcony safety nets strong enough for children and pets?",
        a: "They're made to act as a strong protective barrier and are fixed firmly into the structure. For homes that want a rigid, permanent solution, we also recommend invisible grills.",
      },
      {
        q: "Can the net be installed from railing to ceiling?",
        a: "Yes — full-height coverage is the most common setup. We can also cover just the railing gap or a single side, depending on your balcony.",
      },
      {
        q: "Will it spoil the look of my balcony?",
        a: "The mesh is fine and fitted tight with a neat border, so it reads as a clean frame rather than clutter.",
      },
    ],
  },
  {
    slug: "bird-nets",
    name: "Bird Nets",
    short: "Bird Nets",
    telugu: "ఇక ఆందోళన వద్దు!",
    kicker: "Keep birds away. Keep spaces clean.",
    promise: "Stop birds around windows, AC units, shafts and utility areas.",
    summary:
      "Neat bird netting for the awkward spots — window boxes, AC outdoor units, ducts and service areas — where birds love to settle.",
    metaTitle: "Bird Nets in Kakinada — Window, AC Duct & Utility Bird Netting",
    metaDescription:
      "Bird net installation in Kakinada for windows, AC outdoor units, ducts and utility areas. Keep birds away and spaces clean with neat, durable netting. WhatsApp 95022 35281.",
    keywords: ["bird nets Kakinada", "bird net for windows", "AC duct bird net", "bird protection net", "bird netting installation"],
    image: photos.birdStopped,
    gallery: [images.birdNets, images.buildingNets, images.towerNets],
    intro: [
      "Birds don't only target balconies. Window boxes, the space around AC outdoor units, open ducts and service shafts are all prime nesting spots — and they're hard to clean.",
      "We fit compact bird nets around these awkward areas with a tidy edge, so the space stays clean and accessible for maintenance.",
    ],
    benefits: [
      { title: "Keeps birds away", text: "Blocks the nooks birds use to perch and nest." },
      { title: "Cleaner spaces", text: "No more droppings on window sills and AC units." },
      { title: "Neat finish", text: "Cut and fixed to size so it looks deliberate, not patched." },
      { title: "Service-friendly", text: "Planned so AC and plumbing can still be serviced." },
    ],
    uses: ["Window boxes & grills", "AC outdoor units", "Ducts & shafts", "Utility areas", "Parking & sheds", "Commercial buildings"],
    faqs: [
      {
        q: "Can you net around an AC outdoor unit?",
        a: "Yes. We net the space around the unit so birds can't nest there, while leaving the unit able to breathe and be serviced.",
      },
      {
        q: "Is a bird net different from a pigeon net?",
        a: "They're closely related. 'Bird net' usually refers to the smaller, awkward spots — windows, ducts and AC areas — rather than full balconies or facades.",
      },
      {
        q: "Do you work on commercial buildings?",
        a: "Yes — offices, shops and warehouses with ledges, sheds or ducts that attract birds.",
      },
    ],
  },
  {
    slug: "invisible-grills",
    name: "Invisible Grills",
    short: "Invisible Grills",
    telugu: "బాల్కనీకి సేఫ్టీ • స్టైలిష్ లుక్",
    kicker: "Modern homes. Safer lives.",
    promise: "Rigid balcony safety with slim steel cables — the stylish alternative to iron grills.",
    summary:
      "Tensioned stainless-steel cables in a slim frame: strong protection with a clean, open look that heavy grills can't match.",
    metaTitle: "Invisible Grills in Kakinada — Balcony Invisible Grill Installation",
    metaDescription:
      "Invisible grill installation in Kakinada. Strong, durable steel-cable balcony grills with a clear view and modern look. For homes and apartments. Call 95022 35281.",
    keywords: ["invisible grill Kakinada", "invisible grills for balcony", "balcony invisible grill", "steel cable grill", "invisible grill installation"],
    image: photos.grillView,
    gallery: [images.grill],
    intro: [
      "Traditional iron grills make a balcony feel like a cage. Invisible grills replace the bars with slim, tensioned steel cables that almost disappear from a few steps away.",
      "You get a rigid, permanent safety barrier for children and pets — and a balcony that still looks open, airy and modern.",
    ],
    benefits: [
      { title: "Strong & durable", text: "Tensioned high-grade cables built for years of daily use." },
      { title: "Clear view & open space", text: "No bulky bars between you and the skyline." },
      { title: "Modern look", text: "Slim lines that suit contemporary homes and apartments." },
      { title: "Professional installation", text: "Precise drilling, even tension and a clean finish." },
    ],
    uses: ["Apartment balconies", "Windows", "Open terraces", "Staircase voids", "Duplex railings", "Villas & independent houses"],
    faqs: [
      {
        q: "Are invisible grills really invisible?",
        a: "Not completely — but the cables are slim enough that from a few steps back they fade into the view, which is the whole point.",
      },
      {
        q: "Invisible grill or balcony safety net — which should I choose?",
        a: "Choose a safety net for an economical, flexible barrier that also stops birds. Choose an invisible grill when you want a rigid, permanent safety solution with a premium look.",
      },
      {
        q: "Can invisible grills be fitted to an existing balcony?",
        a: "Yes. They're fixed into the existing walls, floor and ceiling — no structural changes needed in most balconies.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const generalFaqs: Faq[] = [
  {
    q: "How much do nets or invisible grills cost?",
    a: "It depends on the area in square feet, the product you choose and how easy the space is to reach. WhatsApp us a photo and rough measurements and we'll send a clear quote — no obligation.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve Kakinada and the surrounding areas — homes, apartments and commercial buildings. Not sure if we cover your locality? Just ask on WhatsApp.",
  },
  {
    q: "How long does installation take?",
    a: "Most single balconies are finished the same day. Full building facades take longer; we'll confirm the timeline along with your quote.",
  },
  {
    q: "Will the installation damage my walls?",
    a: "We drill small, neat fixing points only where needed and keep the work area tidy. The finished job looks clean from inside and outside.",
  },
  {
    q: "Will nets survive the monsoon and coastal wind?",
    a: "Yes — our nets are weather-proof and fixed under tension, so they're built to handle Kakinada's sun, rain and sea breeze.",
  },
  {
    q: "How do I get started?",
    a: "Call or WhatsApp 95022 35281, tell us what you need and send a photo if you can. We'll take it from there.",
  },
];
