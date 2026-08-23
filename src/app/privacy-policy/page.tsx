import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { buildMetadata } from "@/lib/seo";
import { business } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `Privacy Policy | ${business.name}`,
  description: `How ${business.name} collects, uses, and protects your information.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 lg:py-20">
      <Container className="max-w-2xl">
        <SectionHeading as="h1" eyebrow="Legal" title="Privacy Policy" />

        <div className="prose-legal mt-10 space-y-6 text-sm leading-relaxed text-espresso-soft">
          <p>
            <em>
              ⚠️ Placeholder policy — this page is a starting template only. Have it reviewed by a
              qualified professional before publishing, and update it to reflect your actual data
              practices (booking data, analytics, cookies, etc.) before launch.
            </em>
          </p>

          <div>
            <h2 className="font-display text-xl text-espresso">Information we collect</h2>
            <p className="mt-2">
              When you book an appointment or contact us through this website, we collect the
              details you provide — such as your name, phone number, and appointment
              preferences — solely to schedule and manage your visit to {business.name}.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-espresso">How we use your information</h2>
            <p className="mt-2">
              We use the information you share to confirm appointments, respond to enquiries, and
              communicate with you about your visit. We do not sell your personal information to
              third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-espresso">WhatsApp communication</h2>
            <p className="mt-2">
              Messages sent through our WhatsApp booking links are handled directly within
              WhatsApp, subject to WhatsApp&apos;s own privacy policy and terms of service.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl text-espresso">Contact us</h2>
            <p className="mt-2">
              For any questions about this policy or your information, reach us at{" "}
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
