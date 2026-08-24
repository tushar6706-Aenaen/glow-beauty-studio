import type { Service, ServiceGroup } from "@/types";
import { business } from "@/config/business";

// ⚠️ PLACEHOLDER PRICING & DURATIONS — every `startingPrice` and
// `durationMinutes` below is a realistic-looking placeholder, not a quoted
// price. Replace with the salon's actual price list before launch.
// See CONTENT-GUIDE.md for exactly where to edit this file.

export const serviceGroups: ServiceGroup[] = [
  {
    category: "hair",
    slug: "hair",
    title: "Hair",
    description:
      "Cut, colour, and restorative rituals for hair that moves and shines like it means it.",
  },
  {
    category: "facial-skin",
    slug: "facial",
    title: "Facial & Skin",
    description:
      "Clinically-minded facials and cleanups that read your skin before they treat it.",
  },
  {
    category: "threading-waxing",
    slug: "threading-waxing",
    title: "Threading & Waxing",
    description: "Precise, hygienic hair removal for face and body, done gently.",
  },
  {
    category: "nails",
    slug: "manicure-pedicure",
    title: "Manicure & Pedicure",
    description:
      "Hand and foot care finished to a quiet, considered polish — literally.",
  },
  {
    category: "makeup",
    slug: "party-makeup",
    title: "Party & Occasion Makeup",
    description:
      "Skin-first makeup for evenings that matter, built to photograph as well as it looks in person.",
  },
  {
    category: "bridal",
    slug: "bridal-makeup",
    title: "Bridal Makeup",
    description:
      "A considered, unhurried bridal experience from trial to the last touch-up before the aisle.",
  },
];

export const services: Service[] = [
  {
    slug: "hair-styling",
    category: "hair",
    name: "Hair Styling",
    shortDescription: "Blow-dry, iron work, and finish for everyday polish or a night out.",
    description:
      "A tailored styling session that starts with a conversation about your hair's texture and the look you're after, followed by a wash, blow-dry, and finishing work with premium heat-protectant products.",
    startingPrice: 899,
    durationMinutes: 45,
    image: { src: "/images/services/hair-styling.jpeg", alt: `Stylist finishing a client's blow-dry at ${business.name}` },
    highlights: ["Consultation included", "Heat-protectant products", "Finish that lasts the evening"],
    featured: true,
  },
  {
    slug: "hair-spa",
    category: "hair",
    name: "Hair Spa",
    shortDescription: "A restorative deep-conditioning ritual for dry, tired, or coloured hair.",
    description:
      "A nourishing scalp massage followed by a deep-conditioning mask, steam, and a gentle finish — designed to rebuild moisture and shine in hair that's seen too much heat or colour.",
    startingPrice: 1299,
    durationMinutes: 60,
    image: { src: "/images/services/hair-spa.jpeg", alt: `Hair spa treatment with warm towel wrap at ${business.name}` },
    highlights: ["Scalp massage", "Deep-conditioning mask", "Steam therapy"],
    featured: true,
  },
  {
    slug: "facial",
    category: "facial-skin",
    name: "Signature Facial",
    shortDescription: "A results-focused facial matched to your skin on the day.",
    description:
      "Our estheticians read your skin before choosing products — this isn't a one-size treatment. Expect double cleanse, exfoliation, extraction where needed, a mask suited to your skin, and a calming massage.",
    startingPrice: 1499,
    durationMinutes: 60,
    image: { src: "/images/services/facial.jpeg", alt: `Client receiving a signature facial treatment at ${business.name}` },
    highlights: ["Skin read before treatment", "Premium product lines", "Calming facial massage"],
    featured: true,
  },
  {
    slug: "cleanup",
    category: "facial-skin",
    name: "Express Cleanup",
    shortDescription: "A quicker refresh for skin that needs a lift, not a full facial.",
    description:
      "Cleansing, gentle exfoliation, and a light mask — a shorter treatment for when you need clear, fresh skin before an event without the time for a full facial.",
    startingPrice: 799,
    durationMinutes: 30,
    image: { src: "/images/services/cleanup.jpeg", alt: `Express skin cleanup treatment at ${business.name}` },
    highlights: ["30-minute refresh", "Gentle exfoliation", "Ideal before an event"],
  },
  {
    slug: "threading",
    category: "threading-waxing",
    name: "Threading",
    shortDescription: "Precise brow and face threading with sanitised tools.",
    description:
      "Fine, precise hair removal for brows, upper lip, and face using freshly sanitised thread for every client — sharp shape without the redness of waxing.",
    startingPrice: 99,
    durationMinutes: 15,
    image: { src: "/images/services/threading.jpeg", alt: `Eyebrow threading service at ${business.name}` },
    highlights: ["Fresh thread per client", "Precise brow shaping", "Quick, low-irritation"],
    featured: true,
  },
  {
    slug: "waxing",
    category: "threading-waxing",
    name: "Waxing",
    shortDescription: "Full and half-body waxing with hygienic, single-use application.",
    description:
      "Smooth, even waxing for arms, legs, and full body using quality wax and single-use applicators — every session finished with a soothing after-care lotion.",
    startingPrice: 599,
    durationMinutes: 40,
    image: { src: "/images/services/waxing.jpeg", alt: `Waxing service preparation at ${business.name}` },
    highlights: ["Single-use applicators", "Soothing after-care", "Full & half-body options"],
  },
  {
    slug: "manicure-pedicure",
    category: "nails",
    name: "Manicure & Pedicure",
    shortDescription: "Hand and foot care finished with a considered polish.",
    description:
      "Nail shaping, cuticle care, exfoliation, a hydrating massage, and polish — a classic manicure and pedicure done unhurried, with sanitised tools for every client.",
    startingPrice: 999,
    durationMinutes: 75,
    image: { src: "/images/services/manicure-pedicure.svg", alt: `Manicure in progress at ${business.name}` },
    highlights: ["Sanitised tools per client", "Hydrating hand & foot massage", "Classic or gel polish"],
    featured: true,
  },
  {
    slug: "bridal-makeup",
    category: "bridal",
    name: "Bridal Makeup",
    shortDescription: "A full bridal experience — trial included — for your wedding day.",
    description:
      "Your bridal package begins with a trial to lock in the look, followed by HD makeup and draping/styling support on the day. We work in natural light checks so your makeup holds up in every photograph.",
    startingPrice: 12999,
    durationMinutes: 180,
    image: { src: "/images/services/bridal-makeup.svg", alt: `Bridal makeup application at ${business.name}` },
    highlights: ["Trial session included", "HD, photography-ready finish", "On-location available"],
    featured: true,
  },
  {
    slug: "party-makeup",
    category: "makeup",
    name: "Party Makeup",
    shortDescription: "Skin-first glam for parties, functions, and photoshoots.",
    description:
      "A full face of makeup built to last the evening — skin prep, contour, eye look of your choice, and a long-wear finish suited to the venue's lighting.",
    startingPrice: 2499,
    durationMinutes: 75,
    image: { src: "/images/services/party-makeup.svg", alt: `Party makeup look at ${business.name}` },
    highlights: ["Long-wear finish", "Skin-first application", "Draping assistance available"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceGroupBySlug(slug: string): ServiceGroup | undefined {
  return serviceGroups.find((group) => group.slug === slug);
}

export function getServicesByCategory(category: Service["category"]): Service[] {
  return services.filter((service) => service.category === category);
}

export const featuredServices: Service[] = services.filter((service) => service.featured);
