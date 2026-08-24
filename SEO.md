# Local SEO Playbook

This site is built to compete for searches like *"beauty parlour in Koramangala"*, *"bridal makeup Bengaluru"*, and *"salon near me"*. The technical foundation is in place; the steps below are what actually moves rankings once real content is live.

## What's already implemented

- **Structured data** (`src/lib/schema.ts`): `HealthAndBeautyBusiness` (a `LocalBusiness` subtype) on every page via the root layout, with real address, geo-coordinates, opening hours, phone, price range, and `sameAs` links to Instagram/Google Business Profile. `FAQPage` schema on the homepage and relevant service pages. `Service` + `BreadcrumbList` schema on every service category page.
- **Per-page metadata** (`src/lib/seo.ts`): every route has a unique title following the `[Page] | [Business Name] | Beauty Salon in [Area], [City]` pattern, a unique meta description, a canonical URL, and Open Graph/Twitter tags.
- **Dynamic OG image** (`src/app/opengraph-image.tsx`): a real, generated social-preview card (not a placeholder graphic) built from the actual business name/tagline/location — no photography dependency.
- **Sitemap & robots** (`src/app/sitemap.ts`, `src/app/robots.ts`): every real route included, `/sitemap.xml` referenced from `robots.txt`.
- **Local landing pages**: `/services/hair`, `/services/facial`, `/services/threading-waxing`, `/services/manicure-pedicure`, `/services/party-makeup`, `/services/bridal-makeup` — each with genuinely distinct content (not duplicated across pages), because each maps to a real service category the salon offers.
- **Natural keyword usage**: area + city + service-type phrasing appears in headings and body copy where it reads naturally (hero, FAQ, service descriptions) — never stuffed into invisible or repetitive blocks.
- **Semantic structure**: one `<h1>` per page, logical `<h2>`/`<h3>` hierarchy, descriptive `alt` text on every image, semantic landmarks (`<nav>`, `<main>`, `<footer>`, `<address>`).

## What you (the owner) need to do after launch

### 1. Google Business Profile
This matters more for local ranking than almost anything on the website itself.
- Claim/verify the listing if not already done, using the **exact same** name, address, and phone as `src/config/business.ts`
- Add real, high-quality photos (matching what you use on `/gallery`)
- Set the correct category (Beauty Salon / Hair Salon / etc.) and service list
- Keep hours in sync with `src/config/business.ts` → `openingHours`
- Actively ask happy clients for reviews — this is the review source the site links out to

### 2. Google Search Console
1. Add the production domain as a property
2. Submit `https://yourdomain.com/sitemap.xml`
3. Use the URL Inspection tool to request indexing for the homepage and each service page after launch
4. Watch the Coverage and Performance reports over the following weeks for indexing issues or unexpected query matches

### 3. NAP consistency
"NAP" = Name, Address, Phone. Make sure they're **identical, character-for-character**, across: the website, Google Business Profile, Instagram bio, and any directory listings (Justdial, Yelp-equivalents, etc.). Inconsistent NAP is one of the most common reasons local listings underperform.

### 4. Ongoing content
- Keep `src/data/offers.ts` current — stale offers hurt trust more than having none
- Add real reviews to `src/data/reviews.ts` as they come in
- Periodically refresh gallery photos (`src/data/gallery.ts`) — recency signals matter for a local business

## Structured data validation

After deploying, validate every page type using Google's Rich Results Test:
- Homepage → expect `HealthAndBeautyBusiness` + `WebSite` + `FAQPage`
- Any `/services/[slug]` page → expect `Service` + `BreadcrumbList` (one per service in that category)

## Keyword map (for reference, not for stuffing)

| Intent | Where it appears |
|---|---|
| "[service] in [area]" | Service page H1/description |
| "beauty salon [area], [city]" | Page `<title>` pattern site-wide |
| "bridal makeup [city]" | `/services/bridal-makeup`, FAQ |
| "salon near me" (implicit, via proximity + Maps) | Location section, JSON-LD geo coordinates |

Do not add keyword-stuffed hidden text, doorway pages, or duplicate near-identical service pages purely for SEO — none of that is present in this build and none should be added later; it risks a manual action from Google and reads badly to real visitors.
