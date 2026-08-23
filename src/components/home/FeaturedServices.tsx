import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/common/ServiceCard";
import { Reveal } from "@/components/common/Reveal";
import { LinkButton } from "@/components/ui/button";
import { featuredServices } from "@/data/services";

export function FeaturedServices() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="featured-services-heading">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="featured-services-heading"
            eyebrow="Signature services"
            title="Considered beauty, from everyday to the aisle"
            description="A curated set of our most-booked treatments — see the full menu for everything we offer."
          />
          <LinkButton href="/services" variant="outline" className="shrink-0">
            View all services
          </LinkButton>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredServices.map((service, i) => (
            <Reveal key={service.slug} delayMs={i * 60}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
