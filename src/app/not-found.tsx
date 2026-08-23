import { Container } from "@/components/common/Container";
import { Eyebrow } from "@/components/common/Eyebrow";
import { LinkButton } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <Container className="text-center">
        <Eyebrow className="justify-center">Page not found</Eyebrow>
        <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4rem)] leading-none text-espresso">
          404
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-taupe">
          We couldn&apos;t find the page you were looking for. It may have moved, or the link may be
          out of date.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <LinkButton href="/">Back to Home</LinkButton>
          <LinkButton href="/services" variant="outline">
            View Services
          </LinkButton>
          <WhatsAppButton variant="outline" />
        </div>
      </Container>
    </section>
  );
}
