import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { buildMetadata } from "@/lib/seo";
import { business } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `Terms of Service | ${business.name}`,
  description: `Terms of service for using the ${business.name} website and booking your appointment.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="py-16 lg:py-20">
      <Container className="max-w-2xl">
        <SectionHeading as="h1" eyebrow="Legal" title="Terms of Service" />

        <div className="mt-10 space-y-6 text-sm leading-relaxed text-espresso-soft">
          <p>
            <em>
              ⚠️ Placeholder terms — this page is a starting template only. Have it reviewed by a
              qualified professional and adjusted to your actual booking, cancellation, and
              payment policies before launch.
            </em>
          </p>

          <div>
            <h2 className="font-display text-xl text-espresso">Appointments</h2>
            <p className="mt-2">
              Appointment requests made through this website or via WhatsApp are confirmed
              directly by our team. A request is not a confirmed booking until you receive
              confirmation from {business.name}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-espresso">Cancellations</h2>
            <p className="mt-2">
              We ask that you let us know as early as possible if you need to reschedule or cancel
              an appointment, so we can offer the slot to another client.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-espresso">Pricing</h2>
            <p className="mt-2">
              Prices shown on this website are starting prices and may vary based on hair length,
              condition, or the specifics of your chosen service. We&apos;ll always confirm final
              pricing with you before your appointment.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-espresso">Contact us</h2>
            <p className="mt-2">
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${business.email}`} className="text-espresso underline underline-offset-4">
                {business.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
