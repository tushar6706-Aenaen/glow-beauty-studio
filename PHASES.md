# Build Phases

Status of the v1 build. All phases below are complete unless marked otherwise.

## 1. Scaffold ✅
Next.js 16 (App Router, TypeScript, Turbopack) via `create-next-app`, Tailwind v4, ESLint, strict `tsconfig.json`, `.env.example`.

## 2. Config & data layer ✅
- `src/config/business.ts` — single source of truth for name, address, geo, phone, WhatsApp, hours, Maps/Google Business/Instagram links. Every placeholder value is flagged with a `⚠️ PLACEHOLDER` comment.
- `src/config/site.ts` — canonical URL, primary nav, footer links.
- `src/data/*.ts` — services, service groups, offers, reviews (ships empty — no fabricated testimonials), gallery items, FAQ, before/after pairs, trust stats.
- `src/types/index.ts` — shared types for all of the above.
- `src/lib/` — `whatsapp.ts` (wa.me URL builder), `booking.ts` (booking→WhatsApp adapter, the seam for a future backend), `seo.ts` (metadata builder), `schema.ts` (JSON-LD builders), `utils.ts`.

## 3. Placeholder assets ✅
`scripts/generate-placeholders.mjs` generates 40 on-brand, abstract duotone SVG placeholders at the exact filename and aspect ratio each real photo will need. `public/images/README.md` documents the filename → subject map for drop-in replacement.

## 4. Layout shell ✅
Announcement bar, sticky header with desktop nav + "Book Appointment" CTA, Radix-Dialog-based mobile menu sheet, footer (nav/services/visit/legal), persistent mobile bottom action bar (Call / WhatsApp / Book), and the site's signature `EdgeMark` — a vertical gilt rule + rotated area/city label running the left margin on desktop, present on every page.

## 5. Homepage ✅
Announcement bar · Nav · Hero · Trust strip · Featured services · Signature experience · Before/After (draggable + keyboard-operable, 4 categories via Radix Tabs) · Reviews (honest empty state) · About preview · Location (live Maps embed) · FAQ (Radix Accordion, JSON-LD) · Final CTA · Footer.

The homepage Gallery preview and Offers/"Curated packages" sections from the original brief were built, then removed at the client's request. `/gallery` (with the full filterable gallery) is unaffected and still live from the main nav. `src/data/offers.ts` still holds the 3 example packages — nothing currently renders it, but it's there if an Offers section is wanted again later. The removed `GalleryPreview.tsx`/`Offers.tsx` component files are gone from the working tree but recoverable from git history (`git log`, `git show`) if needed.

## 6. Inner pages ✅
`/services` (grouped menu), `/services/[slug]` (6 category pages: hair, facial, threading-waxing, manicure-pedicure, party-makeup, bridal-makeup — statically generated), `/about`, `/gallery` (filterable masonry), `/reviews`, `/contact`, `/booking`, `/privacy-policy`, `/terms`, `/not-found` (404).

## 7. Booking + WhatsApp integration ✅
`/booking` form: Service → Date → Preferred Time → Name → Phone → Notes → Submit, with client-side validation and accessible error messages. Submit builds a pre-filled WhatsApp message via `submitBooking()` and opens `wa.me`/`api.whatsapp.com` with the encoded details. Verified end-to-end during QA (see `CHECKLIST.md`).

## 8. Technical SEO ✅
Per-route `generateMetadata`/`metadata` via `buildMetadata()` (title, description, canonical, OG, Twitter), `HealthAndBeautyBusiness` JSON-LD (address, geo, hours, sameAs, priceRange, image) in the root layout, `FAQPage` JSON-LD on the homepage and on service group pages with relevant questions, `Service` + `BreadcrumbList` JSON-LD on service pages, `sitemap.ts`, `robots.ts`, dynamically generated `opengraph-image` / `icon` / `apple-icon` (via `next/og`, no static asset needed), semantic heading hierarchy, descriptive alt text throughout.

## 9. QA ✅ (with one noted limitation)
- `npm run build`, `tsc --noEmit`, and `eslint` all pass clean.
- Full interactive walkthrough via browser automation: every homepage section, before/after drag + keyboard control, category tabs, gallery category filter, FAQ accordion, full booking form submission (validation errors confirmed, then a real submission verified to produce a correctly-encoded WhatsApp message with service/date/time/name/phone), 404 page, `sitemap.xml`, `robots.txt`, and the rendered JSON-LD.
- One real bug was found and fixed during QA: `addressLocality` in the LocalBusiness schema was pointing at the neighbourhood ("Koramangala") instead of the city ("Bengaluru") — corrected in `src/lib/schema.ts`.
- **Known limitation:** live mobile-viewport screenshots (360/390/430px) could not be captured in this session — the browser tool's window-resize call was not taking effect in this environment. Responsive behaviour was instead verified by code review of every component's Tailwind breakpoints (mobile-first classes, `lg:`/`sm:` toggles, the dedicated mobile menu and bottom action bar). Re-verify visually on a real device or browser dev tools before launch.

## 10. Docs ✅
This file, plus `README.md`, `CHECKLIST.md`, `CONTENT-GUIDE.md`, `SEO.md`, `DESIGN.md`.

---

## Not built (intentionally out of scope for v1)

Real booking backend/calendar, admin dashboard, payments, CMS, blog, analytics, multi-language. See `README.md` → "What's not built yet" for the seams left for each.
