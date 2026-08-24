# Design System

The brief for this build: a premium beauty brand, not a generic salon template. Concretely, that meant avoiding both defaults AI design tends toward for this brief (heavy pink/gold, glowing CTAs, stock-photo gloss) and choosing a specific, defensible point of view instead.

## Direction

**Editorial luxury**, closer to a fashion magazine or a boutique hospitality brand than a typical salon site. Warm ivory grounds, espresso ink, restrained taupe/sand structure, gold used only as a *hairline or a mark* — never as a fill, never glowing.

## Color tokens

Defined in `src/app/globals.css` under `:root`, exposed to Tailwind via `@theme inline`.

| Token | Hex | Use |
|---|---|---|
| `--ivory` | `#FAF8F4` | Page background |
| `--porcelain` | `#FFFDFA` | Raised/alternate surfaces (cards, alternating sections) |
| `--espresso` | `#241F1C` | Headings, primary text, primary buttons |
| `--espresso-soft` | `#4A4038` | Secondary body text |
| `--taupe` | `#8C7B6B` | Muted/supporting text |
| `--sand` | `#E8E0D5` | Hairline borders, dividers |
| `--sand-strong` | `#D9CEBD` | Stronger borders (dashed empty-states) |
| `--clay` | `#C4B4A2` | Muted accent dots/marks |
| `--gilt` | `#A98A56` | The one metallic accent — eyebrow labels, thin rules, icons, focus rings |
| `--gilt-soft` | `#CDB488` | Lighter gilt, for on-dark contexts and hover states |

No pure black, no bright pink, no gradients as decoration (the only "gradient-like" elements are the intentionally abstract placeholder-image blurs, which disappear once real photography is dropped in).

## Typography

- **Display**: `Bodoni Moda` — a high-contrast didone serif. Deliberately not Playfair Display (the default choice for "elegant serif" in most AI-generated design). Bodoni's sharper, more fashion-editorial character was the point.
- **Body/UI**: `Jost` — a geometric-humanist sans with a touch of Art Deco character in its lowercase, pairing with Bodoni's era-adjacent feel without being a plain, interchangeable system sans.
- **Eyebrows**: 11px, `Jost`, 500 weight, `0.18em` letter-spacing, uppercase, gilt color, always preceded by a 24px gilt hairline (see `Eyebrow.tsx`).
- **Scale**: fluid via `clamp()` — headings scale smoothly between mobile and desktop rather than jumping at breakpoints. See `SectionHeading.tsx` for the shared H2 treatment (`clamp(1.9rem, 4vw, 3rem)`).

Both fonts load via `next/font/google` with `display: swap` and are self-hosted at build time — no runtime request to Google Fonts, no layout shift from late font swaps.

## The signature element

**`EdgeMark`** (`src/components/common/EdgeMark.tsx`): a vertical gilt hairline with a rotated "[Area] · [City]" label, held to the left margin of the viewport on desktop, present on every page. It's the one consistent, memorable device — modeled on the running head/page furniture of an editorial magazine spread, and it does double duty as a subtle, ever-present local-SEO signal (the area/city are always on screen).

Everything else stays deliberately quiet around it: no competing decorative flourishes, no second "signature" motif.

## Layout

- Max content width: 1240px (`Container.tsx`)
- Generous section padding: `py-16`–`py-28` depending on breakpoint
- 1px `--sand` hairline borders instead of drop shadows for most card/section separation
- 2–4px border radii, never full pill shapes — this reads as considered rather than "template-default rounded"
- Asymmetric grids where it suits the content (Hero's offset image frame, Signature Experience's overlapping photo pair) rather than uniform equal-width card walls everywhere

## Motion

One shared primitive: **`Reveal`** (`src/components/common/Reveal.tsx`) — a fade + 12px rise, triggered once via `IntersectionObserver`, applied to individual cards/images as they scroll into view. That's it. No parallax, no scroll-jacking, no animated counters, no library beyond what's already shipped in the browser (`IntersectionObserver`) plus plain CSS.

The two exceptions, both interaction-driven rather than decorative:
- The Before/After slider's drag handle and image reveal (`BeforeAfterGallery.tsx`)
- The mobile menu's slide-in panel (plain CSS transitions keyed off Radix's `data-state`, see the `.mobile-menu-*` rules in `globals.css`)

`prefers-reduced-motion: reduce` disables the reveal animation and the mobile menu transition entirely (content is simply present, not animated in) — see the media-query guards in `globals.css`.

## Component inventory

| Component | Role |
|---|---|
| `Container` | Max-width + responsive padding wrapper |
| `Eyebrow` | Small gilt label + hairline, used above every section heading |
| `SectionHeading` | Shared H1/H2/H3 + eyebrow + description block |
| `Reveal` | Scroll-triggered fade/rise |
| `ServiceCard` | Image + name + description + price/duration + WhatsApp CTA |
| `LocationSection` | Address/hours/parking/map, reused on Home, About, Contact |
| `Faq` | Radix Accordion wrapper, reused on Home and service pages (filtered) |
| `GalleryGrid` | Filterable CSS-columns masonry |
| `WhatsAppButton` / `CallButton` | Config-driven CTA buttons, never hardcode a number |
| `Button` / `LinkButton` / `AnchorButton` (`ui/button.tsx`) | cva-based variants: `primary`, `outline`, `ghost`, `whatsapp`, `subtle` |

## Deliberate rejections

Per the brief's explicit "avoid" list — checked against the final build:
- No pink, no gold *fills* (gold is line-weight/text only)
- No glowing buttons, no gradient backgrounds as decoration
- No pill-shaped buttons or cards
- No stock-photo-style placeholder imagery — placeholders are abstract, clearly marked, and never pretend to be real photography
- No more than one motion primitive; nothing animates purely for show
