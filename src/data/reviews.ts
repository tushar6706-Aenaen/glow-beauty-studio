import type { Review } from "@/types";

// ⚠️ NO FABRICATED REVIEWS. This file ships empty on purpose — real
// testimonials must be copied here verbatim (with the reviewer's
// permission) once available, e.g. from the salon's Google Business
// Profile. The Reviews section is written to render an honest empty state
// instead of inventing quotes. See CONTENT-GUIDE.md.
export const reviews: Review[] = [];

// ⚠️ PLACEHOLDER — replace with the real, current figures from Google
// Business Profile. Do not display these as real until verified.
export const googleRatingSummary = {
  rating: 4.9,
  reviewCount: 180,
  isPlaceholder: true,
};
