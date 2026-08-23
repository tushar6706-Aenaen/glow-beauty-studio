import type { BeforeAfterItem } from "@/types";

export const beforeAfterItems: BeforeAfterItem[] = [
  {
    id: "hair-1",
    category: "hair",
    label: "Colour correction & gloss",
    before: { src: "/images/before-after/hair-before-1.svg", alt: "Hair before colour correction" },
    after: { src: "/images/before-after/hair-after-1.svg", alt: "Hair after colour correction and gloss" },
  },
  {
    id: "makeup-1",
    category: "makeup",
    label: "Party makeup transformation",
    before: { src: "/images/before-after/makeup-before-1.svg", alt: "Client before party makeup application" },
    after: { src: "/images/before-after/makeup-after-1.svg", alt: "Client after party makeup application" },
  },
  {
    id: "skin-1",
    category: "skin",
    label: "Facial glow, 60 minutes",
    before: { src: "/images/before-after/skin-before-1.svg", alt: "Skin before facial treatment" },
    after: { src: "/images/before-after/skin-after-1.svg", alt: "Skin after facial treatment" },
  },
  {
    id: "bridal-1",
    category: "bridal",
    label: "Bridal look, trial to wedding day",
    before: { src: "/images/before-after/bridal-before-1.svg", alt: "Bride during makeup trial" },
    after: { src: "/images/before-after/bridal-after-1.svg", alt: "Bride's finished wedding-day look" },
  },
];

export const beforeAfterCategories: { value: BeforeAfterItem["category"]; label: string }[] = [
  { value: "hair", label: "Hair" },
  { value: "makeup", label: "Makeup" },
  { value: "skin", label: "Skin" },
  { value: "bridal", label: "Bridal" },
];
