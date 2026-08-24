# Replacing placeholder images

Every `.svg` file in this folder is a generated placeholder (soft abstract shapes, no real photography) sized to the exact aspect ratio the site expects. `.jpeg` files are real photography already in place. To swap in a new photo, **overwrite the same filename** — the code never needs to change, since every image path is referenced from `src/data/*.ts` / `src/config/business.ts`.

If you regenerate placeholders after adding a new service/gallery item, run:

```bash
npm run generate:placeholders
```

That script only touches files it manages here — it will not overwrite a real photo you've dropped in under a different filename/extension.

You may replace `.svg` placeholders with `.jpg`/`.jpeg`/`.png`/`.webp` real photos — just update the matching `src` string in the relevant `src/data/*.ts` file (or `src/config/site.ts` → `placeholderImage` and `src/components/home/Hero.tsx` for `hero-main`) to the new extension.

## hero/
| File | Status | Subject |
|---|---|---|
| `hero-main.jpeg` | ✅ Real photo | Client seated in the reception area. Also used as the fallback photo in LocalBusiness structured data. |

## services/ (4:3)
| File | Status | Subject |
|---|---|---|
| `hair-styling.jpeg` | ✅ Real photo | Blow-dry styling |
| `hair-spa.jpeg` | ✅ Real photo | Hair spa / scalp treatment with towel wrap |
| `facial.jpeg` | ✅ Real photo | Facial massage |
| `cleanup.jpeg` | ✅ Real photo | Express cleanup with cotton pads |
| `threading.jpeg` | ✅ Real photo | Eyebrow threading |
| `waxing.jpeg` | ✅ Real photo | Leg waxing — ⚠️ **the beautician's uniform and a background sign show a different, real business's branding ("KAMA", "Veda Spa"). Crop tighter, retouch, or reshoot before using this commercially — do not launch with a competitor's branding visible.** |
| `manicure-pedicure.svg` | ⬜ Placeholder | Still needs a real photo |
| `bridal-makeup.svg` | ⬜ Placeholder | Still needs a real photo |
| `party-makeup.svg` | ⬜ Placeholder | Still needs a real photo |

## gallery/
Filenames and aspect ratios are listed in `src/data/gallery.ts`. Categories: salon, hair, makeup, nails, bridal, skin.

| File | Status |
|---|---|
| `hair-1.jpeg` | ✅ Real photo (hairstylist cutting a client's hair) |
| everything else | ⬜ Placeholder — 15 slots still need real photos |

## before-after/
⬜ All placeholder. Each category (`hair`, `makeup`, `skin`, `bridal`) needs a matching `-before-1` / `-after-1` pair, **both at the same aspect ratio** so the slider aligns cleanly. Shoot both from the same angle/framing for a convincing comparison.

## offers/ (3:2)
⬜ All placeholder — `bridal-glow.svg`, `self-care-sunday.svg`, `hair-spa-ritual.svg`.

## about/
⬜ All placeholder — `owner.svg` (portrait of the founder), `story-1.svg` / `story-2.svg` (studio interior / team at work).
