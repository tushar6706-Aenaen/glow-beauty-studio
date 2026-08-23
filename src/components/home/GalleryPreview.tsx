import Image from "next/image";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { LinkButton } from "@/components/ui/button";
import { galleryItems } from "@/data/gallery";

const preview = galleryItems.slice(0, 8);

export function GalleryPreview() {
  return (
    <section className="bg-porcelain py-20 lg:py-28" aria-labelledby="gallery-preview-heading">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="gallery-preview-heading"
            eyebrow="Studio life"
            title="A closer look inside Aurelle"
          />
          <LinkButton href="/gallery" variant="outline" className="shrink-0">
            View full gallery
          </LinkButton>
        </div>

        <div className="masonry-columns mt-12">
          {preview.map((item) => (
            <div key={item.id} className="masonry-item relative overflow-hidden bg-sand">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={800}
                height={item.aspect === "portrait" ? 1000 : item.aspect === "square" ? 800 : 600}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                className="h-auto w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
