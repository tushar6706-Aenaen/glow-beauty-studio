import Image from "next/image";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/common/Reveal";
import { business } from "@/config/business";

export function AboutPreview() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="about-preview-heading">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="relative aspect-[7/9] w-full max-w-sm overflow-hidden">
            <Image
              src="/images/about/owner.svg"
              alt={`Founder of ${business.name}`}
              fill
              sizes="(min-width: 1024px) 30vw, 80vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="about-preview-heading"
            eyebrow="Our story"
            title="Started with one chair, and a belief in doing less, better"
            description={`${business.name} began as a single-chair studio built on the idea that beauty services should feel personal, unhurried, and genuinely well done — not rushed through a checklist. That's still how we run every appointment today.`}
          />
          <div className="mt-8">
            <LinkButton href="/about" variant="outline">
              Read our full story
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
