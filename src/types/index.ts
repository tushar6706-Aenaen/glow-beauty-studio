// Shared domain types for the salon site. Kept independent of any UI or
// storage layer so the same shapes can later be filled from a CMS or API
// instead of the static files in `src/data`.

export type ServiceCategory =
  | "hair"
  | "facial-skin"
  | "threading-waxing"
  | "nails"
  | "makeup"
  | "bridal";

export interface Service {
  slug: string;
  category: ServiceCategory;
  name: string;
  shortDescription: string;
  description: string;
  /** Rupees, the lower end of the range. Always a placeholder until priced by the owner. */
  startingPrice: number;
  durationMinutes: number;
  image: {
    src: string;
    alt: string;
  };
  /** Shown on the service detail page as bullet highlights. */
  highlights: string[];
  featured?: boolean;
}

export interface ServiceGroup {
  category: ServiceCategory;
  title: string;
  description: string;
  slug: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  eyebrow: string;
  validity: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface Review {
  id: string;
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  service?: string;
  date: string;
}

export type GalleryCategory =
  | "salon"
  | "hair"
  | "makeup"
  | "nails"
  | "bridal"
  | "skin";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  image: {
    src: string;
    alt: string;
  };
  aspect: "portrait" | "square" | "landscape";
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type BeforeAfterCategory = "hair" | "makeup" | "skin" | "bridal";

export interface BeforeAfterItem {
  id: string;
  category: BeforeAfterCategory;
  label: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
}

export interface TrustStat {
  label: string;
  value: string;
  isPlaceholder: boolean;
}

export interface OpeningHoursRange {
  day: string;
  hours: string;
}

/** Data collected by the booking form. Shape is the seam for a future backend. */
export interface BookingRequest {
  serviceSlug: string;
  serviceName: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  notes?: string;
}

export interface BookingResult {
  ok: boolean;
  redirectUrl?: string;
  error?: string;
}
