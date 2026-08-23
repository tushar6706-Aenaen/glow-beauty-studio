import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/types";
import { formatDuration, formatPrice } from "@/lib/utils";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col border border-sand bg-porcelain transition-colors duration-300 hover:border-gilt-soft">
      <Link
        href={`/services#${service.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-sand"
      >
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-tight text-espresso">{service.name}</h3>
        </div>
        <p className="text-sm leading-relaxed text-taupe">{service.shortDescription}</p>
        <div className="mt-1 flex items-center gap-3 text-xs tracking-wide text-taupe">
          <span>From {formatPrice(service.startingPrice)}</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-clay" />
          <span>{formatDuration(service.durationMinutes)}</span>
        </div>
        <div className="mt-auto pt-4">
          <WhatsAppButton
            service={service.name}
            size="sm"
            variant="subtle"
            showIcon={false}
            className="w-full justify-center"
          >
            Book {service.name}
          </WhatsAppButton>
        </div>
      </div>
    </article>
  );
}
