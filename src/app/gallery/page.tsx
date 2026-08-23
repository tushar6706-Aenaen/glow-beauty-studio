import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { GalleryGrid } from "@/components/common/GalleryGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { business, areaCity } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `Gallery | ${business.name}`,
  description: `Browse photos from ${business.name} in ${areaCity} — the studio, hair, makeup, nails, bridal, and skin work from our team.`,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />

      <section className="border-b border-sand py-16 lg:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Studio life"
            title="Gallery"
            description="A look at our studio and the work we're proud of — filter by category to see more."
          />
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container>
          <GalleryGrid />
        </Container>
      </section>
    </>
  );
}
