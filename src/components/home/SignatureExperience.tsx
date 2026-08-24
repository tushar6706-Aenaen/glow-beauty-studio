import Image from "next/image";
import { Sparkles, ShieldCheck, Heart, Gem } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { business } from "@/config/business";

const pillars = [
  {
    icon: Sparkles,
    title: "Personalised, not prescribed",
    text: "Every visit begins with a conversation. We read your hair and skin before we treat them.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene as a discipline",
    text: "Sanitised tools, single-use applicators, and fresh linens for every single client, always.",
  },
  {
    icon: Gem,
    title: "Premium products, chosen deliberately",
    text: "We use professional-grade lines selected for results, not the cheapest supplier.",
  },
  {
    icon: Heart,
    title: "Time to actually relax",
    text: "Appointments are paced so you're never rushed through a treatment or out the door.",
  },
];

export function SignatureExperience() {
  return (
    <section className="bg-porcelain py-20 lg:py-28" aria-labelledby="signature-heading">
      <Container className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            id="signature-heading"
            eyebrow={`The ${business.name.split(" ")[0]} approach`}
            title="An experience built around attention, not volume"
            description="We keep our appointment book paced deliberately — fewer clients per day, more care per client."
          />

          <dl className="mt-10 grid gap-8 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div key={pillar.title}>
                <dt className="flex items-center gap-3 font-display text-lg text-espresso">
                  <pillar.icon className="size-5 text-gilt" aria-hidden />
                  {pillar.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-taupe">{pillar.text}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Reveal className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/images/about/story-1.svg"
              alt={`Interior of the ${business.name} treatment room`}
              fill
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="object-cover"
            />
          </div>
          <div className="relative mt-4 ml-auto aspect-[4/3] w-3/5 overflow-hidden border-4 border-ivory">
            <Image
              src="/images/about/story-2.svg"
              alt={`Stylist at ${business.name} attending to a client`}
              fill
              sizes="(min-width: 1024px) 27vw, 55vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
