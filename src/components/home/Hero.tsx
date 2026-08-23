import Image from "next/image";
import { MapPin } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { LinkButton } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { business, areaCity } from "@/config/business";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-sand bg-ivory">
      <Container className="grid gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <div className="flex flex-col justify-center">
          <Eyebrow>{areaCity}</Eyebrow>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-[1.03] tracking-tight text-espresso">
            Beauty,
            <br />
            thoughtfully refined.
          </h1>

          <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-taupe">
            Premium hair, skin, and bridal beauty services in {business.address.area}, delivered
            by experienced professionals in a calm, considered studio — built around you, not a
            production line.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <LinkButton href="/booking" size="lg">
              Book Appointment
            </LinkButton>
            <WhatsAppButton size="lg" variant="outline">
              WhatsApp Us
            </WhatsAppButton>
          </div>

          <a
            href={business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 text-sm text-espresso-soft hover:text-gilt"
          >
            <MapPin className="size-4 text-gilt" aria-hidden />
            {areaCity} — get directions
          </a>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -top-4 -right-4 hidden h-full w-full border border-gilt-soft sm:block"
          />
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
            <Image
              src="/images/hero/hero-main.svg"
              alt="Client receiving a beauty treatment at Aurelle Beauty Studio"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
