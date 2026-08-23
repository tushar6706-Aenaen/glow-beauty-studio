import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { SignatureExperience } from "@/components/home/SignatureExperience";
import { BeforeAfter } from "@/components/home/BeforeAfter";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Offers } from "@/components/home/Offers";
import { Reviews } from "@/components/home/Reviews";
import { AboutPreview } from "@/components/home/AboutPreview";
import { LocationSection } from "@/components/common/LocationSection";
import { Faq } from "@/components/common/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildFaqSchema } from "@/lib/schema";
import { faqItems } from "@/data/faq";
import { business } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `${business.name} | Beauty Salon in ${business.address.area}, ${business.address.city}`,
  description: `Premium hair, skin, and bridal beauty services in ${business.address.area}, ${business.address.city}. Book hair styling, facials, threading, waxing, manicure & pedicure, and bridal makeup online or on WhatsApp.`,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFaqSchema(faqItems)} />
      <Hero />
      <TrustStrip />
      <FeaturedServices />
      <SignatureExperience />
      <BeforeAfter />
      <GalleryPreview />
      <Offers />
      <Reviews />
      <AboutPreview />
      <LocationSection />
      <Faq items={faqItems} />
      <FinalCta />
    </>
  );
}
