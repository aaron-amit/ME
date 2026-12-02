// Crops clean photo regions out of the source posters in public/images/src
// and writes optimised WebP files to public/images. Run with: npm run images
import sharp from "sharp";
import path from "node:path";

const SRC = "public/images/src";
const OUT = "public/images";

const crops = [
  { src: "4.jpg", out: "hero-building.webp", left: 422, top: 25, width: 298, height: 470 },
  { src: "2.jpg", out: "invisible-grill.webp", left: 0, top: 405, width: 560, height: 575 },
  { src: "3.jpg", out: "pigeons.webp", left: 312, top: 104, width: 280, height: 108 },
  { src: "3.jpg", out: "building-nets.webp", left: 605, top: 36, width: 248, height: 224 },
  { src: "3.jpg", out: "balcony-safety.webp", left: 0, top: 410, width: 295, height: 190 },
  { src: "3.jpg", out: "bird-nets.webp", left: 300, top: 410, width: 282, height: 192 },
  { src: "3.jpg", out: "cloth-hanger.webp", left: 597, top: 410, width: 256, height: 200 },
  { src: "3.jpg", out: "balcony-sunset.webp", left: 0, top: 730, width: 288, height: 165 },
  { src: "3.jpg", out: "tower-nets.webp", left: 295, top: 728, width: 290, height: 168 },
  { src: "3.jpg", out: "balcony-railing.webp", left: 593, top: 728, width: 260, height: 172 },
  { src: "1.jpg", out: "balcony-real.webp", left: 0, top: 0, width: 225, height: 478 },
];

for (const c of crops) {
  const { src, out, ...region } = c;
  await sharp(path.join(SRC, src)).extract(region).webp({ quality: 90 }).toFile(path.join(OUT, out));
  console.log("wrote", out);
}

// Contact sheet for visual QA (scratch only)
if (process.env.SHEET) {
  const tiles = await Promise.all(
    crops.map((c) => sharp(path.join(OUT, c.out)).resize(300, 300, { fit: "contain", background: "#fff" }).png().toBuffer())
  );
  await sharp({ create: { width: 1200, height: 900, channels: 3, background: "#ddd" } })
    .composite(tiles.map((input, i) => ({ input, left: (i % 4) * 300, top: Math.floor(i / 4) * 300 })))
    .png()
    .toFile(process.env.SHEET);
}
