import { business } from "@/config/business";
import { siteConfig } from "@/config/site";
import type { FaqItem, Service } from "@/types";

const dayMap: Record<string, string> = {
  Monday: "Mo",
  Tuesday: "Tu",
  Wednesday: "We",
  Thursday: "Th",
  Friday: "Fr",
  Saturday: "Sa",
  Sunday: "Su",
};

/**
 * `HealthAndBeautyBusiness` (a LocalBusiness subtype) JSON-LD for the whole
 * site. Rendered once in the root layout. All values are sourced from
 * `config/business.ts` — nothing here is invented.
 */
export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: business.name,
    image: `${siteConfig.url}${siteConfig.placeholderImage}`,
    url: siteConfig.url,
    telephone: business.phoneDial,
    priceRange: business.priceRange,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${business.address.line1}, ${business.address.line2}, ${business.address.area}`,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    openingHoursSpecification: business.openingHoursSpecification.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.days.map((d) => Object.entries(dayMap).find(([, v]) => v === d)?.[0] ?? d),
      opens: spec.opens,
      closes: spec.closes,
    })),
    sameAs: [business.instagramUrl, business.googleBusinessProfileUrl].filter(Boolean),
    hasMap: business.googleMapsUrl,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: business.name,
    publisher: { "@id": `${siteConfig.url}/#business` },
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildServiceSchema(service: Service, groupTitle: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    name: service.name,
    description: service.description,
    category: groupTitle,
    provider: { "@id": `${siteConfig.url}/#business` },
    areaServed: `${business.address.area}, ${business.address.city}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: service.startingPrice,
      availability: "https://schema.org/InStock",
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
