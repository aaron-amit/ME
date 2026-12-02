// Generates the social share image (app/opengraph-image.jpg) and the Apple touch icon
// (app/apple-icon.png). Run with: npm run brand
import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";

const W = 1200, H = 630;

const net = Array.from({ length: 70 }, (_, i) => {
  const o = i * 24 - 600;
  return `<path d="M${o} 0 L${o + H} ${H}" /><path d="M${o + H} 0 L${o} ${H}" />`;
}).join("");

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="glow" cx="0.2" cy="0.2" r="0.8">
      <stop offset="0" stop-color="#1b2a6b" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#0e1116" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#0e1116"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <g stroke="#ffffff" stroke-opacity="0.05" stroke-width="1.2">${net}</g>

  <g transform="translate(72 70) scale(1.25)">
    <path d="M24 3.5 7 9.6v12.1c0 10.1 7 18.3 17 22.8 10-4.5 17-12.7 17-22.8V9.6L24 3.5Z" fill="#FFD60A"/>
    <path d="M24 9.2 12 13.6v8.6c0 7.3 5 13.3 12 16.7 7-3.4 12-9.4 12-16.7v-8.6L24 9.2Z" fill="#0E1116"/>
  </g>
  <text x="146" y="102" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" fill="#ffffff">moshi<tspan fill="#FFD60A">.</tspan></text>
  <text x="148" y="124" font-family="Consolas, monospace" font-size="13" letter-spacing="5" fill="#ffffff" fill-opacity="0.6">ENTERPRISES</text>

  <text font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="66" fill="#ffffff" letter-spacing="-2">
    <tspan x="72" y="262">Let the breeze in.</tspan>
    <tspan x="72" y="342">Keep the </tspan>
  </text>
  <rect x="344" y="286" width="268" height="74" rx="10" fill="#FFD60A"/>
  <text x="358" y="342" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="66" fill="#0e1116" letter-spacing="-2">pigeons</text>
  <text x="628" y="342" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="66" fill="#ffffff" letter-spacing="-2">out.</text>

  <text x="72" y="420" font-family="Segoe UI, Arial, sans-serif" font-size="25" fill="#ffffff" fill-opacity="0.7">Pigeon nets · Balcony safety nets · Bird nets · Invisible grills</text>
  <rect x="72" y="476" width="330" height="64" rx="32" fill="#FFD60A"/>
  <text x="237" y="518" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="27" font-weight="700" fill="#0e1116">+91 95022 35281</text>
  <text x="426" y="518" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#ffffff" fill-opacity="0.75">Kakinada &amp; surrounding areas</text>
</svg>`;

const photo = await sharp("public/images/photos/balconies-bird-netting-960.webp")
  .resize(300, 470, { fit: "cover", position: "left" })
  .composite([{ input: Buffer.from(`<svg width="300" height="470"><rect width="300" height="470" rx="28" fill="#fff"/></svg>`), blend: "dest-in" }])
  .png()
  .toBuffer();

await sharp(Buffer.from(svg))
  .composite([{ input: photo, left: W - 300 - 70, top: 80 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("app/opengraph-image.jpg");
await writeFile("app/twitter-image.jpg", await readFile("app/opengraph-image.jpg"));
await writeFile("app/opengraph-image.alt.txt", "Moshi Enterprises — pigeon nets, balcony safety nets, bird nets and invisible grills in Kakinada");
await writeFile("app/twitter-image.alt.txt", "Moshi Enterprises — pigeon nets, balcony safety nets, bird nets and invisible grills in Kakinada");
console.log("wrote app/opengraph-image.jpg");

const icon = await readFile("app/icon.svg");
await sharp(icon, { density: 600 }).resize(180, 180).png().toFile("app/apple-icon.png");
console.log("wrote app/apple-icon.png");
