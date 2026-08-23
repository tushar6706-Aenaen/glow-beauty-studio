import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { LocationSection } from "@/components/common/LocationSection";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { CallButton } from "@/components/common/CallButton";
import { LinkButton } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { business, areaCity } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `Contact | ${business.name}`,
  description: `Get in touch with ${business.name} in ${areaCity} — call, message us on WhatsApp, or book an appointment online.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="border-b border-sand py-16 lg:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Get in touch"
            title="Contact us"
            description="The fastest way to reach us is WhatsApp — most enquiries get a reply within the hour during opening times."
          />

          <div className="mt-8 flex flex-wrap gap-4">
            <WhatsAppButton size="lg" />
            <CallButton size="lg" />
            <LinkButton href="/booking" size="lg" variant="outline">
              Book Online
            </LinkButton>
          </div>
        </Container>
      </section>

      <LocationSection />
    </>
  );
}
