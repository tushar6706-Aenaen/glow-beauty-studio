import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { business } from "@/config/business";

interface BuildMetadataOptions {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/services/hair". */
  path: string;
  noIndex?: boolean;
}

/**
 * Central metadata builder. Every route's `generateMetadata` (or static
 * `metadata`) should call this rather than constructing the Metadata object
 * by hand, so title formatting, canonical URLs, and Open Graph defaults
 * stay consistent site-wide.
 *
 * The social preview image itself is not set here — it comes from the
 * file-based `app/opengraph-image.tsx` convention, which Next.js applies
 * automatically to every route that doesn't define its own.
 */
export function buildMetadata({ title, description, path, noIndex }: BuildMetadataOptions): Metadata {
  const url = new URL(path, siteConfig.url).toString();

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/** "[Business Name] | Beauty Salon in [Area], [City]" — the default page-title pattern. */
export function titleWithArea(pageTitle?: string): string {
  const suffix = `${business.name} | Beauty Salon in ${business.address.area}, ${business.address.city}`;
  return pageTitle ? `${pageTitle} | ${suffix}` : suffix;
}
