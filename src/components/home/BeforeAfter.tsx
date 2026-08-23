import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BeforeAfterGallery } from "@/components/home/BeforeAfterGallery";

export function BeforeAfter() {
  return (
    <section className="py-20 lg:py-28" aria-labelledby="before-after-heading">
      <Container>
        <SectionHeading
          id="before-after-heading"
          eyebrow="Real results"
          title="See the difference, drag to compare"
          description="A few of the transformations we're proudest of, across hair, makeup, skin, and bridal."
          align="center"
          className="mx-auto"
        />
        <div className="mt-12">
          <BeforeAfterGallery />
        </div>
      </Container>
    </section>
  );
}
