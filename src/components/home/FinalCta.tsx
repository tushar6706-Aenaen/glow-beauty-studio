import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { LinkButton } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export function FinalCta() {
  return (
    <section className="bg-espresso py-20 text-porcelain lg:py-28">
      <Container className="flex flex-col items-center text-center">
        <Eyebrow className="justify-center text-gilt-soft">Ready when you are</Eyebrow>
        <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] tracking-tight">
          Ready for your next beauty appointment?
        </h2>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-porcelain/70">
          Tell us what you&apos;d like, and we&apos;ll take care of the rest — book online or start a
          conversation on WhatsApp.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <LinkButton href="/booking" size="lg" variant="primary" className="bg-porcelain text-espresso hover:bg-sand">
            Book Appointment
          </LinkButton>
          <WhatsAppButton size="lg" variant="outline" className="border-porcelain text-porcelain hover:bg-porcelain hover:text-espresso">
            WhatsApp Us
          </WhatsAppButton>
        </div>
      </Container>
    </section>
  );
}
