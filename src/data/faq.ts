import type { FaqItem } from "@/types";
import { areaCity, business } from "@/config/business";

// Local-SEO-friendly FAQ content. Copy references business.ts so the
// area/city and hours stay correct if the business location changes.

export const faqItems: FaqItem[] = [
  {
    question: "What beauty services do you offer?",
    answer:
      "We offer hair styling and hair spa, facials and skin cleanups, threading and waxing, manicures and pedicures, and both party and bridal makeup. See our full services page for details, starting prices, and durations.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "We recommend booking ahead, especially on weekends and for makeup services, so we can plan the right amount of time with you. Walk-ins are welcome when a slot is free — call or WhatsApp us to check availability.",
  },
  {
    question: "Do you offer bridal makeup?",
    answer:
      "Yes. Our bridal package includes a trial session so we can lock in your look ahead of the wedding, followed by HD makeup application on the day, with on-location service available.",
  },
  {
    question: "How much does bridal makeup cost?",
    answer: `Bridal makeup starts from ₹${(12999).toLocaleString("en-IN")} and varies with the package, trial sessions, and whether you'd like on-location service. Message us on WhatsApp with your date for an exact quote.`,
  },
  {
    question: "Do you offer hair spa treatments?",
    answer:
      "Yes — our hair spa is a deep-conditioning treatment with a scalp massage and steam, recommended every few weeks to keep coloured or heat-styled hair healthy.",
  },
  {
    question: "Do you provide services for special occasions?",
    answer:
      "Yes, we regularly do hair and makeup for parties, festive functions, engagements, and photoshoots, in addition to bridal services. Let us know the occasion when you book so we can plan timing accordingly.",
  },
  {
    question: "Where is the salon located?",
    answer: `We're located in ${areaCity}. See our location section for the full address, parking information, and a map link for directions.`,
  },
  {
    question: "What are your opening hours?",
    answer: `We're open ${business.openingHours
      .filter((h) => h.hours !== "Closed")
      .map((h) => h.day)
      .join(", ")}. See the location section below for exact timings by day.`,
  },
];
