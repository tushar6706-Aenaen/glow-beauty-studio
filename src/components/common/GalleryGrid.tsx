"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { galleryCategories, galleryItems } from "@/data/gallery";

const heightBySpect = { portrait: 1000, square: 900, landscape: 750 } as const;

export function GalleryGrid() {
  const [active, setActive] = useState<(typeof galleryCategories)[number]["value"]>("all");
  const items = active === "all" ? galleryItems : galleryItems.filter((i) => i.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery by category">
        {galleryCategories.map((cat) => (
          <button
            key={cat.value}
            type="button"
            aria-pressed={active === cat.value}
            onClick={() => setActive(cat.value)}
            className={cn(
              "border px-4 py-2 text-sm tracking-wide transition-colors",
              "border-sand text-taupe hover:border-gilt-soft",
              active === cat.value && "border-espresso text-espresso",
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="masonry-columns mt-10">
        {items.map((item) => (
          <div key={item.id} className="masonry-item relative overflow-hidden bg-sand">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              width={800}
              height={heightBySpect[item.aspect]}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
              className="h-auto w-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
