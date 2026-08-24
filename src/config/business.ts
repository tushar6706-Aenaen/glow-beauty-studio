// ─────────────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH for real-world business information.
//
// Every phone number, address, hour, and social link on the site is read
// from this file (or from environment variables it falls back to) — never
// hardcoded inside a component. Replace the PLACEHOLDER values below with
// the real business details before launch. See CONTENT-GUIDE.md.
// ─────────────────────────────────────────────────────────────────────────

import type { OpeningHoursRange } from "@/types";

/** Digits-only, international format, no "+", no spaces — required by wa.me/tel: links. */
const PLACEHOLDER_WHATSAPP_DIGITS = "919999999999";

export const business = {
  /** ⚠️ PLACEHOLDER — replace with the real registered/trading name. */
  name: "Aurelle Beauty Studio",
  legalName: "Aurelle Beauty Studio",
  tagline: "Beauty, thoughtfully refined.",

  /** ⚠️ PLACEHOLDER street/floor/landmark — area, city, state are real; replace the rest. */
  address: {
    line1: "12 Lotus Enclave, 2nd Floor",
    line2: "Near Palm Grove Signal",
    area: "Chandlodia",
    city: "Ahmedabad",
    state: "Gujarat",
    /** ⚠️ Best-guess PIN for Chandlodia — verify and correct before launch. */
    postalCode: "382481",
    country: "IN",
  },

  /** ⚠️ PLACEHOLDER — approximate Chandlodia coordinates only. Replace with the exact pin from Google Maps "Share location" once the street address is final. */
  geo: {
    latitude: 23.094,
    longitude: 72.547,
  },

  /** ⚠️ PLACEHOLDER — paste the real Google Maps place link and embed src once the exact location is pinned. */
  googleMapsUrl: "https://maps.google.com/?q=Aurelle+Beauty+Studio+Chandlodia+Ahmedabad",
  googleMapsEmbedSrc:
    "https://www.google.com/maps?q=Chandlodia,Ahmedabad&output=embed",

  /** ⚠️ PLACEHOLDER — replace with the real Google Business Profile URL once verified. */
  googleBusinessProfileUrl: "https://www.google.com/maps/place/?q=place_id:PLACEHOLDER",

  /**
   * Phone shown for calling. Reads from NEXT_PUBLIC_PHONE_NUMBER so the number
   * can be swapped per-deployment without a code change.
   * ⚠️ PLACEHOLDER fallback below — set the env var for production.
   */
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+91 99999 99999",
  phoneDial: process.env.NEXT_PUBLIC_PHONE_DIAL ?? "+919999999999",

  /**
   * WhatsApp number, digits only, international format (no "+").
   * ⚠️ PLACEHOLDER fallback below — set NEXT_PUBLIC_WHATSAPP_NUMBER for production.
   */
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? PLACEHOLDER_WHATSAPP_DIGITS,

  /** ⚠️ PLACEHOLDER — replace with the real inbox used for enquiries. */
  email: "hello@aurellebeauty.example",

  /** ⚠️ PLACEHOLDER — replace with the real Instagram handle/URL. */
  instagramUrl: "https://www.instagram.com/aurellebeautystudio/",

  /** Rough price band for LocalBusiness schema. Adjust once services are priced. */
  priceRange: "₹₹ – ₹₹₹",

  openingHours: [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday", hours: "10:00 AM – 8:00 PM" },
    { day: "Wednesday", hours: "10:00 AM – 8:00 PM" },
    { day: "Thursday", hours: "10:00 AM – 8:00 PM" },
    { day: "Friday", hours: "10:00 AM – 8:00 PM" },
    { day: "Saturday", hours: "9:30 AM – 9:00 PM" },
    { day: "Sunday", hours: "9:30 AM – 9:00 PM" },
  ] satisfies OpeningHoursRange[],

  /** Structured-data opening hours, schema.org day abbreviations + 24h times. */
  openingHoursSpecification: [
    { days: ["Tu", "We", "Th", "Fr"], opens: "10:00", closes: "20:00" },
    { days: ["Sa", "Su"], opens: "09:30", closes: "21:00" },
  ],

  /** ⚠️ PLACEHOLDER — replace with real parking guidance for the location. */
  parkingInfo:
    "Two-wheeler parking available directly outside; car parking in the society basement — ask our team for the visitor pass.",
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.area}, ${business.address.city}, ${business.address.state} ${business.address.postalCode}`;

export const areaCity = `${business.address.area}, ${business.address.city}`;
