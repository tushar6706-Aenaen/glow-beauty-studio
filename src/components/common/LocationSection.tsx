import { MapPin, Clock, Car, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnchorButton } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { business, fullAddress } from "@/config/business";
import { buildTelUrl } from "@/lib/whatsapp";

interface LocationSectionProps {
  headingLevel?: "h1" | "h2";
}

export function LocationSection({ headingLevel = "h2" }: LocationSectionProps) {
  return (
    <section className="border-t border-sand bg-porcelain py-20 lg:py-28" aria-labelledby="location-heading">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="location-heading"
            as={headingLevel}
            eyebrow="Find us"
            title={`Visit us in ${business.address.area}`}
          />

          <div className="mt-8 space-y-6 text-sm text-espresso-soft">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gilt" aria-hidden />
              <span>{fullAddress}</span>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-gilt" aria-hidden />
              <a href={buildTelUrl()} className="hover:text-gilt">
                {business.phoneDisplay}
              </a>
            </p>
            <div className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-gilt" aria-hidden />
              <ul className="w-full max-w-xs space-y-1">
                {business.openingHours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4">
                    <span>{h.day}</span>
                    <span className="text-taupe">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="flex gap-3">
              <Car className="mt-0.5 size-5 shrink-0 text-gilt" aria-hidden />
              <span className="text-taupe">{business.parkingInfo}</span>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <AnchorButton href={business.googleMapsUrl} target="_blank" rel="noopener noreferrer">
              Get Directions
            </AnchorButton>
            <WhatsAppButton variant="outline" />
          </div>
        </div>

        <div className="aspect-[4/3] w-full overflow-hidden border border-sand lg:aspect-auto">
          <iframe
            title={`Map showing ${business.name} location in ${business.address.area}, ${business.address.city}`}
            src={business.googleMapsEmbedSrc}
            className="h-full min-h-[320px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Container>
    </section>
  );
}
