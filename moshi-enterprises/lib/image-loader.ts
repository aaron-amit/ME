"use client";

/**
 * Static-export image loader. Photos in /images/photos/ have pre-generated widths
 * (see scripts/process-photos.mjs), so next/image can emit a real srcset and each
 * device downloads only the size it needs. Other images are served as-is.
 */
const WIDTHS = [320, 480, 640, 960, 1280, 1920];

export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (src.startsWith("/images/photos/")) {
    const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
    return src.replace(/\.webp$/, `-${w}.webp`);
  }
  return `${src}?w=${width}`;
}
