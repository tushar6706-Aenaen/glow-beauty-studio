// Site-wide, non-business-specific configuration: canonical URL, default
// social-preview image, and primary navigation. Business facts live in
// `business.ts`; this file is about the *site*, not the *salon*.

export const siteConfig = {
  /** ⚠️ Set NEXT_PUBLIC_SITE_URL in production (e.g. https://aurellebeauty.example). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aurellebeauty.example",
  /**
   * Representative photo used only in LocalBusiness JSON-LD (schema.ts).
   * Social-preview cards are generated separately by app/opengraph-image.tsx.
   * Currently the real hero photo — swap if a better representative shot
   * becomes available.
   */
  placeholderImage: "/images/hero/hero-main.jpeg",
  twitterHandle: undefined as string | undefined,
};

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export const footerServiceLinks: NavItem[] = [
  { label: "Hair", href: "/services/hair" },
  { label: "Facial & Skin", href: "/services/facial" },
  { label: "Bridal Makeup", href: "/services/bridal-makeup" },
  { label: "Manicure & Pedicure", href: "/services/manicure-pedicure" },
];

export const legalLinks: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
];
