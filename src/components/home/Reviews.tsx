import { Star } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnchorButton } from "@/components/ui/button";
import { reviews, googleRatingSummary } from "@/data/reviews";
import { business } from "@/config/business";

export function Reviews() {
  return (
    <section className="bg-porcelain py-20 lg:py-28" aria-labelledby="reviews-heading">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            id="reviews-heading"
            eyebrow="In our clients' words"
            title={`What it's like to visit ${business.name.split(" ")[0]}`}
          />
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="size-4"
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
        </div>

        {reviews.length > 0 ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {reviews.map((review) => (
              <blockquote key={review.id} className="border border-sand bg-ivory p-8">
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
          <div className="mt-12 border border-dashed border-sand-strong bg-ivory p-10 text-center">
            <p className="text-sm leading-relaxed text-taupe">
              We&apos;re bringing verified reviews from our Google Business Profile to this page
              shortly. In the meantime, see what real clients are saying directly on Google.
            </p>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <AnchorButton
            href={business.googleBusinessProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
          >
            See us on Google
          </AnchorButton>
        </div>
      </Container>
    </section>
  );
}
