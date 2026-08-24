# Pre-Launch Checklist

Work through this before pointing a real domain at the site. Items are grouped so content/business owners and engineers can each take their section.

## 1. Real business content (owner)

See `CONTENT-GUIDE.md` for exact file locations.

- [ ] Replace the placeholder business name "Aurelle Beauty Studio" everywhere it should change (`src/config/business.ts` is the only place that matters — everything else reads from it)
- [x] Area, city, state — **Chandlodia, Ahmedabad, Gujarat**, confirmed and set
- [ ] Real street address (building/floor/landmark) — still the generic placeholder ("12 Lotus Enclave...")
- [ ] Postal code — currently `382481`, a **best guess for Chandlodia, not verified** — confirm the exact PIN for the real address
- [ ] Real latitude/longitude (`src/config/business.ts` → `geo`) — currently an **approximate Chandlodia-area estimate**, not the real building. Get the exact pin from Google Maps → right-click the location → the coordinates copy straight from there
- [ ] Real Google Maps share link and embed `src` (`googleMapsUrl`, `googleMapsEmbedSrc`) — currently point at a Chandlodia-area search, not the exact business listing
- [ ] Real Google Business Profile URL (`googleBusinessProfileUrl`) — used by both the "See us on Google" buttons and the reviews link
- [ ] Real phone number, set via `NEXT_PUBLIC_PHONE_DISPLAY` / `NEXT_PUBLIC_PHONE_DIAL` env vars
- [ ] Real WhatsApp number, digits-only international format, set via `NEXT_PUBLIC_WHATSAPP_NUMBER`
- [ ] Real opening hours (`business.openingHours` **and** `business.openingHoursSpecification` — both must match)
- [ ] Real Instagram URL (`business.instagramUrl`)
- [ ] Real parking info (`business.parkingInfo`)
- [ ] Real trust-strip numbers — years of experience, client count, Google rating, service count (`src/data/trust.ts`). **Do not launch with the placeholder figures.**
- [ ] Real, permission-granted reviews added to `src/data/reviews.ts` (or leave empty — the empty state is honest and fine to ship)
- [ ] Real prices and durations for every service (`src/data/services.ts`)
- [ ] Real current offers, or remove ones that don't apply (`src/data/offers.ts`)
- [ ] Privacy Policy and Terms pages reviewed by a qualified professional (`src/app/privacy-policy`, `src/app/terms` — both are explicitly marked as placeholder templates)

## 2. Real photography (owner / photographer)

- [x] Follow `public/images/README.md` — every placeholder filename and required aspect ratio is documented there
- [x] After swapping images, spot-check that `next/image` isn't stretching/cropping oddly — verified in-browser on Home, `/services`, and `/gallery` for every photo added so far; all crop cleanly via `object-cover`
- [x] Hero image — real photo in place (`hero-main.jpeg`)
- [ ] Service images — **6 of 9 done**: `hair-styling`, `hair-spa`, `facial`, `cleanup`, `threading`, `waxing` ✅. Still placeholder: `manicure-pedicure`, `bridal-makeup`, `party-makeup`
- [ ] ⚠️ **Action needed**: the `waxing.jpeg` photo shows a different real business's branding in the background (a "KAMA" logo on the beautician's uniform and a "Veda Spa" sign). Crop tighter, retouch it out, or reshoot before this goes live — do not launch with a competitor's branding visible on the site
- [ ] Gallery images — **1 of 16 done**: `hair-1` ✅. 15 slots still placeholder
- [ ] Before/after pairs — all 4 categories still placeholder
- [ ] Offer images — all 3 still placeholder
- [ ] About page — owner portrait + 2 studio story images still placeholder

## 3. Engineering

- [x] `npm run build` passes clean (zero TypeScript/ESLint errors) — last verified after adding the real photos in `public/images_pr/`; re-run after any further content changes
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real production domain before deploying (affects canonical URLs, sitemap, JSON-LD)
- [ ] Re-run `npm run generate:placeholders` only if you've added new service/gallery entries and need fresh placeholder slots — never run it after real photos are in place (it will not overwrite files it doesn't manage, but double-check)
- [ ] Submit the production sitemap (`/sitemap.xml`) to Google Search Console (see `SEO.md`)
- [ ] Verify the Google Business Profile listing matches the site's NAP (Name, Address, Phone) exactly
- [ ] Validate structured data with Google's Rich Results Test on the production URL
- [ ] Re-check Lighthouse (Performance/Accessibility/Best Practices/SEO) on the deployed site — targets: 90+ across the board on mobile

## 4. Manual QA pass (do this on a real phone, not just dev tools)

- [ ] Every nav link, footer link, and CTA — no dead links
- [ ] Mobile bottom bar (Call / WhatsApp / Book) is reachable and doesn't overlap content on every page
- [ ] Mobile menu opens/closes cleanly, all links work, focus doesn't escape while open
- [ ] Booking form: submit with real data, confirm the WhatsApp message arrives correctly formatted
- [ ] "Get Directions" opens the real address correctly in Maps
- [ ] `tel:` link dials the real number on a phone
- [ ] WhatsApp fallback: on a device *without* WhatsApp installed, tap a WhatsApp button and confirm the "Call us instead" note appears within ~2 seconds; on a device *with* WhatsApp, confirm the note does **not** appear (it's a heuristic, not a guarantee — false positives/negatives are possible on unusual browser/OS combos, so this is worth a real spot-check)
- [ ] Test at 360px, 390px, 430px (phones), 768px (tablet), 1280px and 1600px+ (desktop) — this could not be automated in the build session; see `PHASES.md` for why
- [ ] Keyboard-only pass: tab through the homepage and the booking form, confirm visible focus rings throughout and no keyboard traps
- [ ] Test with a screen reader on at least the booking form and FAQ accordion
- [ ] `prefers-reduced-motion` respected — enable it in OS settings and confirm animations are effectively off

## 5. Content honesty check

- [ ] No placeholder statistic, review, or price is visible anywhere without being replaced or clearly intended as a stand-in
- [ ] Nothing on the live site claims a specific rating/review count that hasn't been verified against the real Google Business Profile

## 6. Session log

Dated record of work completed against this checklist, most recent first.

- [x] **2026-08-23** — Added a fallback for WhatsApp CTAs when WhatsApp isn't available on the visitor's device. Browsers give no reliable "did WhatsApp open" signal, so this uses a best-effort heuristic (`src/hooks/useWhatsAppFallback.ts`): if the tab is still visible ~1.5s after tapping a WhatsApp link, WhatsApp likely didn't open, and a small note appears with a tap-to-call alternative. Wired into the shared `WhatsAppButton` component (used site-wide) and into the `/booking` success panel. `Footer` and `MobileActionBar`'s icon-only WhatsApp links were left as-is since a Call option already sits directly next to them in both. Verified: `tsc`, `eslint`, `npm run build` clean; confirmed no layout regression on the `w-full` (service cards), `flex-1` (mobile menu), and color-override (Final CTA on dark background) usages; confirmed the fallback panel renders correctly and its dismiss button works, by simulating a blocked/failed handoff in-browser.
- [x] **2026-08-23** — Updated the business location to the real area/city/state: Chandlodia, Ahmedabad, Gujarat (`src/config/business.ts`). Street address, exact geo-coordinates, and postal code are still placeholders — see section 1 below, "⚠️ needs verification" items added there. Verified: `tsc`, `eslint`, `npm run build` clean; confirmed in-browser that the hero, page title, and LocalBusiness JSON-LD all reflect the new location correctly.
- [x] **2026-08-23** — Removed the homepage "Studio life / A closer look inside Aurelle" (Gallery preview) and "Curated packages / Considered pairings, not blanket discounts" (Offers) sections at the client's request. Deleted `src/components/home/GalleryPreview.tsx` and `Offers.tsx` (no longer imported anywhere); `src/app/page.tsx` updated. `/gallery` page and `src/data/offers.ts` are untouched and still available if these come back later. Verified: `tsc`, `eslint`, `npm run build` all clean; confirmed in-browser that the homepage section order and JSON-LD are intact with no gap.
- [x] **2026-08-23** — Replaced 8 generated placeholders with real photography supplied in `public/images_pr/`: hero image, 6 of 9 service card images, and 1 of 16 gallery images. Fixed one incorrect alt text (`gallery/hair-1`) to match the real photo. Flagged a real issue: `services/waxing.jpeg` shows a different business's branding ("KAMA", "Veda Spa") in the background — needs cropping/retouching/reshooting before commercial launch (see section 2 above). Verified: `tsc`, `eslint`, `npm run build` all clean; confirmed in-browser on Home, `/services`, `/gallery`.
- [x] **2026-08-23** — Fixed a real LocalBusiness JSON-LD bug found during QA: `addressLocality` was set to the neighbourhood ("Koramangala") instead of the city ("Bengaluru"), which is incorrect per schema.org/Google conventions. Corrected in `src/lib/schema.ts`.
- [x] **2026-08-23** — Fixed 8 instances of the brand name hardcoded as a string literal directly in components/data (violating the "no business info inside components" rule) — all now read from `business.name` in `src/config/business.ts`.
- [x] **2026-08-23** — Initial v1 build: full homepage, all inner pages, booking → WhatsApp flow, technical SEO, design system, and documentation. See `PHASES.md` for the full build breakdown.
