import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, Gem, Users, Clock3 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { LocationSection } from "@/components/common/LocationSection";
import { LinkButton } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { business, areaCity } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `About | ${business.name}`,
  description: `The story behind ${business.name}, a premium beauty studio in ${areaCity} — our philosophy, our team, and why clients trust us with hair, skin, and bridal beauty.`,
  path: "/about",
});

const values = [
  { icon: ShieldCheck, title: "Hygiene first", text: "Sanitised tools and single-use applicators for every client, every time." },
  { icon: Gem, title: "Considered products", text: "We work with professional-grade lines chosen for results, not margin." },
  { icon: Users, title: "Experienced hands", text: "Our team trains continually and specialises across hair, skin, and makeup." },
  { icon: Clock3, title: "Unhurried appointments", text: "We pace our bookings so no one is rushed through a treatment." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="border-b border-sand py-16 lg:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="About us"
            title={`The story behind ${business.name}`}
            description={`A premium beauty studio in ${areaCity}, built around care, hygiene, and doing fewer things properly rather than everything quickly.`}
          />
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-20">
          <div className="relative aspect-[7/9] w-full overflow-hidden lg:sticky lg:top-28">
            <Image
              src="/images/about/owner.svg"
              alt={`Founder of ${business.name}`}
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-6 text-[1.0625rem] leading-relaxed text-espresso-soft">
            <p>
              {business.name} started as a single-chair studio with a simple conviction: beauty
              services feel better — and last longer — when they aren&apos;t rushed. That idea still
              shapes how we run the studio today, from how many appointments we take in a day to
              the products we choose to keep on our shelves.
            </p>
            <p>
              Every treatment begins with a short conversation, not a fixed script. Hair, skin,
              and makeup all respond differently to different people, and our team is trained to
              read that before reaching for a single tool.
            </p>
            <p>
              We&apos;ve grown slowly and deliberately — by referral more than advertising — and that&apos;s
              exactly how we&apos;d like to keep growing. If you&apos;re looking for a studio that treats
              your time and your skin with equal care, we&apos;d love to have you in the chair.
            </p>

            <div className="pt-2">
              <LinkButton href="/booking">Book an appointment</LinkButton>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-sand bg-porcelain py-16 lg:py-20">
        <Container>
          <SectionHeading eyebrow="What we hold to" title="Our approach to beauty" align="center" className="mx-auto" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <value.icon className="mx-auto size-6 text-gilt" aria-hidden />
                <h3 className="mt-4 font-display text-lg text-espresso">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-taupe">{value.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <LocationSection />
    </>
  );
}
