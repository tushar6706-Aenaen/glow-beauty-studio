import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/common/ServiceCard";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { serviceGroups, getServicesByCategory } from "@/data/services";
import { business } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `Services | ${business.name}`,
  description: `Explore the full menu at ${business.name}: hair styling and spa, facials and skin cleanups, threading and waxing, manicure and pedicure, party makeup, and bridal makeup in ${business.address.area}, ${business.address.city}.`,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="border-b border-sand py-16 lg:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="The full menu"
            title="Services"
            description={`Every treatment we offer at ${business.name}, from a quick express cleanup to a full bridal experience. Prices shown are starting prices — message us on WhatsApp for an exact quote.`}
          />
        </Container>
      </section>

      {serviceGroups.map((group) => {
        const groupServices = getServicesByCategory(group.category);
        return (
          <section
            key={group.slug}
            id={group.slug}
            className="scroll-mt-24 border-b border-sand py-16 last:border-b-0 lg:py-20"
            aria-labelledby={`${group.slug}-heading`}
          >
            <Container>
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2 id={`${group.slug}-heading`} className="font-display text-3xl text-espresso">
                    {group.title}
                  </h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-taupe">
                    {group.description}
                  </p>
                </div>
                <Link
                  href={`/services/${group.slug}`}
                  className="shrink-0 text-sm tracking-wide text-espresso underline underline-offset-4 hover:text-gilt"
                >
                  View {group.title.toLowerCase()} page
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {groupServices.map((service) => (
                  <div key={service.slug} id={service.slug}>
                    <ServiceCard service={service} />
                  </div>
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <section className="bg-porcelain py-16 text-center lg:py-20">
        <Container>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-taupe">
            Not sure what&apos;s right for you? Message us with what you&apos;re after and we&apos;ll help you
            pick.
          </p>
          <div className="mt-6 flex justify-center">
            <WhatsAppButton size="lg" />
          </div>
        </Container>
      </section>
    </>
  );
}
