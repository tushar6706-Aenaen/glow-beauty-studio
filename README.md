# Aurelle Beauty Studio — Website

A premium, conversion-focused website for a local women's beauty salon, built with Next.js (App Router), TypeScript, and Tailwind CSS.

> **"Aurelle Beauty Studio"** is a placeholder brand name for development. See [`CONTENT-GUIDE.md`](./CONTENT-GUIDE.md) to swap in the real business.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS v4** (CSS-first theme, no config file)
- **Radix UI primitives** (Accordion, Dialog, Tabs, Slot, Label) with hand-styled wrappers — no shadcn CLI dependency, full control over the design tokens
- **Framer Motion** — used sparingly, only where it genuinely helps (currently unused directly; `Reveal` uses plain CSS + IntersectionObserver instead, see [`DESIGN.md`](./DESIGN.md))
- **lucide-react** for icons
- **next/font** (Bodoni Moda + Jost, self-hosted, zero runtime network requests)

No CMS, no backend, no analytics in this version — see "What's not built yet" below.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # ESLint
npm run generate:placeholders   # regenerate placeholder images (see public/images/README.md)
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in real values before deploying:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, used in metadata, sitemap, JSON-LD |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits-only international number every WhatsApp CTA links to |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Phone number as shown to visitors |
| `NEXT_PUBLIC_PHONE_DIAL` | Phone number used in `tel:` links |

Everything else business-specific (address, hours, socials, Maps links) lives in `src/config/business.ts`, not in environment variables — see [`CONTENT-GUIDE.md`](./CONTENT-GUIDE.md).

## Project structure

```
src/
  app/            Routes (App Router) — one folder per URL segment
  config/         business.ts (salon facts) + site.ts (nav, canonical URL)
  data/           services, offers, reviews, gallery, faq, before/after, trust stats
  lib/            whatsapp.ts, booking.ts, seo.ts, schema.ts (JSON-LD), utils.ts
  types/          shared TypeScript types
  components/
    layout/       Header, MobileMenu, Footer, AnnouncementBar, MobileActionBar
    home/         Homepage-only sections (Hero, SignatureExperience, FinalCta, ...)
    common/       Reusable across pages (ServiceCard, LocationSection, Faq, GalleryGrid, ...)
    booking/      BookingForm
    seo/          JsonLd
    ui/           Hand-built Button/LinkButton/AnchorButton (cva-based)
public/images/    Placeholder imagery + README.md explaining what to replace
scripts/          generate-placeholders.mjs
```

**Golden rule enforced throughout:** no business fact (name, phone, address, price, hours) is hardcoded inside a component. Everything reads from `config/` or `data/`. Read [`CONTENT-GUIDE.md`](./CONTENT-GUIDE.md) before editing content.

## Other docs

- [`PHASES.md`](./PHASES.md) — what was built, in what order, and what's left
- [`CHECKLIST.md`](./CHECKLIST.md) — pre-launch QA checklist
- [`CONTENT-GUIDE.md`](./CONTENT-GUIDE.md) — exactly which file to edit for every piece of business content
- [`SEO.md`](./SEO.md) — local SEO playbook (Google Business Profile, Search Console, schema notes)
- [`DESIGN.md`](./DESIGN.md) — design system reference (tokens, type scale, components, motion rules)

## What's not built yet (by design)

Scoped out of this version so the first release stays focused; the code is shaped to add these without a rewrite:

- **Real booking backend** — `/booking` currently formats the request into a WhatsApp message via `src/lib/booking.ts#submitBooking`. That function's signature (`BookingRequest -> Promise<BookingResult>`) is the intended seam for a real API/calendar integration later.
- **Admin dashboard / CMS** — content lives in typed files under `src/data/` and `src/config/`, which is the natural place to point a future CMS or admin UI at.
- **Real reviews** — `src/data/reviews.ts` ships with an empty array on purpose. No testimonials are fabricated; the Reviews section shows an honest empty state and links to the Google Business Profile until real reviews are added.
- Payments, analytics, blog, multi-language.
