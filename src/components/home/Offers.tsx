import Image from "next/image";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Eyebrow } from "@/components/common/Eyebrow";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { Reveal } from "@/components/common/Reveal";
import { offers } from "@/data/offers";

export function Offers() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="offers-heading">
      <Container>
        <SectionHeading
          id="offers-heading"
          eyebrow="Curated packages"
          title="Considered pairings, not blanket discounts"
          description="A few of our favourite ways to spend time with us — ask in-studio or on WhatsApp for current availability."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {offers.map((offer, i) => (
            <Reveal key={offer.id} delayMs={i * 80}>
              <article className="flex h-full flex-col border border-sand bg-porcelain">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-sand">
                  <Image
                    src={offer.image.src}
                    alt={offer.image.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <Eyebrow>{offer.eyebrow}</Eyebrow>
                  <h3 className="font-display text-2xl text-espresso">{offer.title}</h3>
                  <p className="text-sm leading-relaxed text-taupe">{offer.description}</p>
                  <p className="text-xs text-clay">{offer.validity}</p>
                  <div className="mt-auto pt-4">
                    <WhatsAppButton
                      service={offer.title}
                      variant="subtle"
                      size="sm"
                      showIcon={false}
                      className="w-full justify-center"
                    >
                      Ask about this package
                    </WhatsAppButton>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
