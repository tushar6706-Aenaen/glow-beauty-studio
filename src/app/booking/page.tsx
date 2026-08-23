import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BookingForm } from "@/components/booking/BookingForm";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { CallButton } from "@/components/common/CallButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { business, areaCity } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `Book Appointment | ${business.name}`,
  description: `Book your appointment at ${business.name} in ${areaCity}. Choose a service, date, and time, and we'll confirm on WhatsApp.`,
  path: "/booking",
});

export default function BookingPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Booking", path: "/booking" },
        ])}
      />

      <section className="border-b border-sand py-16 lg:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Reserve your slot"
            title="Book an appointment"
            description="Tell us what you're after and we'll confirm your appointment on WhatsApp — usually within the hour during opening times."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="max-w-2xl">
          <Suspense fallback={null}>
            <BookingForm />
          </Suspense>

          <div className="mt-10 flex flex-col items-center gap-3 border-t border-sand pt-8 text-center">
            <p className="text-sm text-taupe">Prefer to talk it through first?</p>
            <div className="flex gap-3">
              <WhatsAppButton variant="outline" />
              <CallButton />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
