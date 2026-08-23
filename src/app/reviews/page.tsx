import type { Metadata } from "next";
import { Star } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnchorButton } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { reviews, googleRatingSummary } from "@/data/reviews";
import { business, areaCity } from "@/config/business";

export const metadata: Metadata = buildMetadata({
  title: `Reviews | ${business.name}`,
  description: `See what clients say about ${business.name} in ${areaCity}, and read verified reviews on our Google Business Profile.`,
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />

      <section className="border-b border-sand py-16 lg:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="In our clients' words"
            title="Reviews"
            description="We link directly to our Google Business Profile so every review you read there is independently verified."
          />

          <div className="mt-8 flex items-center gap-3">
            <div className="flex items-center gap-1" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="size-5"
                  fill={i < Math.round(googleRatingSummary.rating) ? "#A98A56" : "none"}
                  stroke="#A98A56"
                />
              ))}
            </div>
            <span className="text-sm text-taupe">
              {googleRatingSummary.rating.toFixed(1)} · {googleRatingSummary.reviewCount}+ Google
              reviews
            </span>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container>
          {reviews.length > 0 ? (
            <div className="grid gap-6 lg:grid-cols-3">
              {reviews.map((review) => (
                <blockquote key={review.id} className="border border-sand bg-porcelain p-8">
                  <div className="flex items-center gap-1" aria-hidden>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5" fill={i < review.rating ? "#A98A56" : "none"} stroke="#A98A56" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-espresso-soft">“{review.text}”</p>
                  <footer className="mt-5 text-xs tracking-wide text-taupe">
                    <cite className="not-italic text-espresso">{review.author}</cite>
                    {review.service ? ` — ${review.service}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-lg border border-dashed border-sand-strong bg-porcelain p-10 text-center">
              <p className="text-sm leading-relaxed text-taupe">
                We haven&apos;t published written reviews on this page yet. Every review we&apos;ve earned
                lives on our Google Business Profile, verified and unedited — take a look there.
              </p>
            </div>
          )}

          <div className="mt-10 flex justify-center">
            <AnchorButton
              href={business.googleBusinessProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              See us on Google
            </AnchorButton>
          </div>
        </Container>
      </section>
    </>
  );
}
