# ME

## moshi-enterprises

Rebranded website for **Moshi Enterprises** — pigeon nets, balcony safety nets, bird nets and invisible grills in Kakinada.

- **Stack:** Next.js 15 (static export), React 19, TypeScript, Tailwind CSS v4, Phosphor Icons
- **Pages:** home, services index, four service landing pages, image credits, 404
- **SEO:** per-page metadata and canonicals, JSON-LD (LocalBusiness, Service, FAQPage, BreadcrumbList), sitemap, robots, Open Graph images
- **Motion:** custom, dependency-free animation layer (scroll reveals, interactive net physics, scroll-scrubbed install story)

### Run locally

```bash
cd moshi-enterprises
npm install
npm run dev            # development server on http://localhost:3000
npm run build          # static export to out/
npm run preview        # serve out/ on http://localhost:3000
```

Set `NEXT_PUBLIC_SITE_URL` to the live domain at build time so canonical URLs, the sitemap and social previews point to it.

### Project layout

| Path | What lives there |
|---|---|
| `app/` | Routes, layout, metadata, sitemap/robots/manifest |
| `components/` | UI, home-page sections, motion engine |
| `lib/` | Business details, service content, schema.org builders, photo manifest |
| `public/images/` | Client photos and licensed photography (see `/credits`) |
| `scripts/` | Image cropping, photo processing, OG image generation, static preview server |
