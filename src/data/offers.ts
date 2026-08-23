import type { Offer } from "@/types";

// ⚠️ PLACEHOLDER OFFERS — copy only, no discount percentages or prices are
// implied. Replace title/description/validity with real, currently-running
// promotions before launch, or remove entries that don't apply.

export const offers: Offer[] = [
  {
    id: "bridal-glow",
    eyebrow: "For brides-to-be",
    title: "Bridal Glow Package",
    description:
      "A multi-session run-up to your wedding — facials, hair spa, and your bridal makeup trial, planned together so your skin and hair peak on the day.",
    validity: "Ask us about current availability for your wedding date.",
    image: { src: "/images/offers/bridal-glow.svg", alt: "Bridal glow package styling session" },
  },
  {
    id: "self-care-sunday",
    eyebrow: "Weekly ritual",
    title: "Self-Care Sunday",
    description:
      "A quieter Sunday slot pairing a facial with a manicure or pedicure — a paced, unhurried couple of hours to reset before the week ahead.",
    validity: "Sundays, by appointment.",
    image: { src: "/images/offers/self-care-sunday.svg", alt: "Self-care Sunday facial and manicure pairing" },
  },
  {
    id: "hair-spa-ritual",
    eyebrow: "Seasonal care",
    title: "Hair Spa Ritual",
    description:
      "Deep-conditioning hair spa paired with a scalp treatment, recommended every few weeks through the drier months to keep colour and texture in good health.",
    validity: "Ask in-studio for current seasonal pairing.",
    image: { src: "/images/offers/hair-spa-ritual.svg", alt: "Hair spa ritual scalp treatment" },
  },
];
