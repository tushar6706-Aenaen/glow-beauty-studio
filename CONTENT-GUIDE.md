# Content Guide — where to edit what

Every piece of business content lives in a typed file. Edit the value, save, and every place it's used across the site updates automatically. You do not need to touch any component to change content.

| I want to change… | Edit this file | Notes |
|---|---|---|
| Business name, tagline | `src/config/business.ts` → `name`, `tagline` | Also drives the browser-tab OG image and JSON-LD |
| Address, area, city, postal code | `src/config/business.ts` → `address` | Used in footer, location section, JSON-LD, and page titles ("Beauty Salon in [Area], [City]") |
| Map coordinates | `src/config/business.ts` → `geo` | From Google Maps → right-click your location → the lat/lng shown copies directly |
| Google Maps link / embed | `src/config/business.ts` → `googleMapsUrl`, `googleMapsEmbedSrc` | The embed `src` powers the live map iframe on Home/About/Contact |
| Google Business Profile link | `src/config/business.ts` → `googleBusinessProfileUrl` | Powers every "See us on Google" button |
| Phone number | `.env.local` → `NEXT_PUBLIC_PHONE_DISPLAY`, `NEXT_PUBLIC_PHONE_DIAL` | Display format vs. dial format (dial needs a leading `+`, no spaces) |
| WhatsApp number | `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits only, international format, **no leading `+`** |
| Opening hours | `src/config/business.ts` → `openingHours` (display) **and** `openingHoursSpecification` (schema) | Keep both in sync — the first is what visitors see, the second is what Google reads |
| Instagram link | `src/config/business.ts` → `instagramUrl` | |
| Parking info | `src/config/business.ts` → `parkingInfo` | |
| Price range for schema (₹/₹₹/₹₹₹) | `src/config/business.ts` → `priceRange` | |
| Trust strip numbers (years, clients, rating, service count) | `src/data/trust.ts` | ⚠️ Currently placeholder values — replace before launch |
| Services (name, price, duration, description, image) | `src/data/services.ts` → `services` array | Each service has a `category` that determines which `/services/[category-page]` it appears on |
| Service category pages (titles/descriptions) | `src/data/services.ts` → `serviceGroups` array | Controls `/services/hair`, `/services/bridal-makeup`, etc. |
| Promotional offers | `src/data/offers.ts` | Ships with 3 example packages — replace or remove |
| Reviews | `src/data/reviews.ts` | Ships **empty on purpose**. Only add real, permission-granted reviews — never fabricate |
| Google rating summary shown next to Reviews | `src/data/reviews.ts` → `googleRatingSummary` | ⚠️ Placeholder — replace with the verified current rating/count |
| Gallery photos | `src/data/gallery.ts` | Each item needs a `category` (salon/hair/makeup/nails/bridal/skin) and an `aspect` (portrait/square/landscape) matching its actual image |
| Before/after pairs | `src/data/before-after.ts` | One pair per category (hair/makeup/skin/bridal); both images in a pair must share the same aspect ratio |
| FAQ questions & answers | `src/data/faq.ts` | Also feeds the homepage `FAQPage` JSON-LD |
| Navigation menu items | `src/config/site.ts` → `primaryNav` | |
| Footer service shortcuts | `src/config/site.ts` → `footerServiceLinks` | |
| Privacy Policy / Terms text | `src/app/privacy-policy/page.tsx`, `src/app/terms/page.tsx` | ⚠️ Both are marked as placeholder templates — have a professional review before publishing |
| Site canonical URL (for SEO) | `.env.local` → `NEXT_PUBLIC_SITE_URL` | Set this to the real production domain before deploying |

## Photos

See `public/images/README.md` — it lists every image slot with the exact filename and aspect ratio expected. Overwrite the placeholder file with the same name; no code changes needed.

## Adding a brand-new service

1. Add an entry to the `services` array in `src/data/services.ts` (needs a unique `slug` and an existing `category`)
2. Add its image file per `public/images/README.md` conventions (`services/<slug>.svg`, 800×600)
3. If it's `featured: true`, it will also appear in the homepage's "Signature services" section (keep this list to ~4 services)

## Adding a brand-new service category page

1. Add an entry to `serviceGroups` in `src/data/services.ts` with a new `slug` and `category`
2. Every `service` that uses that `category` will automatically appear on `/services/<slug>`
3. Add it to `footerServiceLinks` in `src/config/site.ts` if it should appear in the footer
