// Turns source photos into responsive WebP sizes + blur placeholders.
//   node scripts/process-photos.mjs <sourceDir> [creditsJson]
// Outputs public/images/photos/<name>-<width>.webp and lib/photos.json.
// If a credits JSON is given (array of {name,title,author,license,licenseUrl,source}),
// it is copied to lib/credits.json for the /credits page.
import sharp from "sharp";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export const WIDTHS = [320, 480, 640, 960, 1280, 1920];
const [srcDir, creditsFile] = process.argv.slice(2);
if (!srcDir) throw new Error("Usage: node scripts/process-photos.mjs <sourceDir> [creditsJson]");

// Detail-heavy images get softer compression
const OVERRIDES = { "tower-ac-units": { quality: 60 } };

const OUT = "public/images/photos";
await mkdir(OUT, { recursive: true });
const manifest = {};

for (const file of (await readdir(srcDir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()) {
  const name = file.replace(/\.[^.]+$/, "");
  const input = path.join(srcDir, file);
  const meta = await sharp(input).rotate().metadata();
  const flip = (meta.orientation || 1) >= 5;
  const w = flip ? meta.height : meta.width;
  const h = flip ? meta.width : meta.height;
  const o = OVERRIDES[name] || {};
  for (const width of WIDTHS) {
    await sharp(input)
      .rotate()
      .resize({ width: Math.min(width, w) })
      .webp({ quality: o.quality ?? (width >= 1280 ? 70 : 74), effort: 5 })
      .toFile(path.join(OUT, `${name}-${width}.webp`));
  }
  const blur = await sharp(input).rotate().resize(20).webp({ quality: 40 }).toBuffer();
  manifest[name] = { w: Math.min(w, 1920), h: Math.round((h * Math.min(w, 1920)) / w), blur: `data:image/webp;base64,${blur.toString("base64")}` };
  console.log("✓", name, `${w}x${h}`);
}

await writeFile("lib/photos.json", JSON.stringify(manifest, null, 1));
if (creditsFile) {
  const credits = JSON.parse(await readFile(creditsFile, "utf8")).filter((c) => manifest[c.name]);
  await writeFile("lib/credits.json", JSON.stringify(credits, null, 1));
  console.log("✓ credits for", credits.length, "photos");
}
