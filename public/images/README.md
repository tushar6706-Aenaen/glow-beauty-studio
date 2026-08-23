# Replacing placeholder images

Every file in this folder is a generated placeholder (soft abstract shapes,
no real photography) sized to the exact aspect ratio the site expects. To
swap in real photography, **overwrite the same filename** — the code never
needs to change, since every image path is referenced from
`src/data/*.ts` / `src/config/business.ts`.

If you regenerate placeholders after adding a new service/gallery item, run:

```bash
npm run generate:placeholders
```

That script only touches files it manages here — drop a real photo in and
it won't be overwritten unless you rerun the generator for that exact path.

You may replace `.svg` placeholders with `.jpg`/`.png`/`.webp` real photos —
just update the matching `src` string in the relevant `src/data/*.ts` file
(or `src/config/business.ts` for `hero-main`) to the new extension.

## hero/
| File | Aspect | Subject |
|---|---|---|
| `hero-main.svg` | 960×1200 (4:5 portrait) | The single hero image — editorial, well-lit, ideally a stylist at work or a finished look. This is also the fallback photo used in LocalBusiness structured data. |

## services/ (800×600, 4:3)
One image per service card — `hair-styling.svg`, `hair-spa.svg`, `facial.svg`,
`cleanup.svg`, `threading.svg`, `waxing.svg`, `manicure-pedicure.svg`,
`bridal-makeup.svg`, `party-makeup.svg`. Show the service being performed or
a clean result shot.

## gallery/
Filenames and aspect ratios are listed in `src/data/gallery.ts`. Categories:
salon, hair, makeup, nails, bridal, skin — six categories, mixed portrait/
square/landscape for a natural masonry layout.

## before-after/
Each category (`hair`, `makeup`, `skin`, `bridal`) needs a matching
`-before-1.svg` / `-after-1.svg` pair, **both at 800×1000** so the slider
aligns cleanly. Shoot both from the same angle/framing for a convincing
comparison.

## offers/ (900×600, 3:2)
`bridal-glow.svg`, `self-care-sunday.svg`, `hair-spa-ritual.svg` — one
representative image per promotional package.

## about/
| File | Aspect | Subject |
|---|---|---|
| `owner.svg` | 700×900 (portrait) | A real portrait of the owner/founder. |
| `story-1.svg` | 1000×750 (landscape) | The studio interior. |
| `story-2.svg` | 1000×750 (landscape) | The team or owner at work. |
