import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/common/ServiceCard";
import { Faq } from "@/components/common/Faq";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildServiceSchema } from "@/lib/schema";
import { serviceGroups, getServiceGroupBySlug, getServicesByCategory } from "@/data/services";
import { faqItems } from "@/data/faq";
import { business } from "@/config/business";

export function generateStaticParams() {
  return serviceGroups.map((group) => ({ slug: group.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const group = getServiceGroupBySlug(slug);
  if (!group) return {};

  return buildMetadata({
    title: `${group.title} | ${business.name}`,
    description: `${group.description} Book ${group.title.toLowerCase()} services at ${business.name} in ${business.address.area}, ${business.address.city}.`,
    path: `/services/${group.slug}`,
  });
}

export default async function ServiceGroupPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const group = getServiceGroupBySlug(slug);
  if (!group) notFound();

  const groupServices = getServicesByCategory(group.category);
  const relevantFaq = faqItems.filter((item) =>
    group.category === "bridal"
      ? item.question.toLowerCase().includes("bridal")
      : group.category === "hair"
        ? item.question.toLowerCase().includes("hair")
        : false,
  );

  return (
    <>
      {groupServices.map((service) => (
        <JsonLd key={service.slug} data={buildServiceSchema(service, group.title)} />
      ))}
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: group.title, path: `/services/${group.slug}` },
        ])}
      />

      <section className="border-b border-sand py-16 lg:py-20">
        <Container>
          <SectionHeading as="h1" eyebrow="Services" title={group.title} description={group.description} />
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {groupServices.map((service) => (
              <div key={service.slug} id={service.slug}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>

          <div className="mt-14 border border-sand bg-porcelain p-8 text-center">
            <p className="mx-auto max-w-md text-sm leading-relaxed text-taupe">
              Ready to book {group.title.toLowerCase()}? Send us your preferred date and we&apos;ll
              confirm a time.
            </p>
            <div className="mt-5 flex justify-center">
              <WhatsAppButton service={group.title} size="lg" />
            </div>
          </div>
        </Container>
      </section>

      {relevantFaq.length > 0 && <Faq items={relevantFaq} />}
    </>
  );
}
