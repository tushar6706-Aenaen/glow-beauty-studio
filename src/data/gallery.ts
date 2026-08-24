import type { GalleryItem } from "@/types";
import { business } from "@/config/business";

// Placeholder gallery images live in /public/images/gallery — see the
// README.md in that folder for the exact filename → subject map to use
// when dropping in real photography.

export const galleryItems: GalleryItem[] = [
  { id: "salon-1", category: "salon", aspect: "landscape", image: { src: "/images/gallery/salon-1.svg", alt: `${business.name} reception and waiting area` } },
  { id: "salon-2", category: "salon", aspect: "portrait", image: { src: "/images/gallery/salon-2.svg", alt: `Styling chairs at ${business.name}` } },
  { id: "hair-1", category: "hair", aspect: "portrait", image: { src: "/images/gallery/hair-1.jpeg", alt: `Hairstylist cutting a client's hair at ${business.name}` } },
  { id: "hair-2", category: "hair", aspect: "square", image: { src: "/images/gallery/hair-2.svg", alt: "Client mid hair styling session" } },
  { id: "hair-3", category: "hair", aspect: "landscape", image: { src: "/images/gallery/hair-3.svg", alt: "Hair spa treatment application" } },
  { id: "makeup-1", category: "makeup", aspect: "portrait", image: { src: "/images/gallery/makeup-1.svg", alt: "Finished party makeup look" } },
  { id: "makeup-2", category: "makeup", aspect: "square", image: { src: "/images/gallery/makeup-2.svg", alt: "Makeup artist applying eyeshadow" } },
  { id: "nails-1", category: "nails", aspect: "square", image: { src: "/images/gallery/nails-1.svg", alt: "Finished manicure with neutral polish" } },
  { id: "nails-2", category: "nails", aspect: "portrait", image: { src: "/images/gallery/nails-2.svg", alt: "Pedicure treatment in progress" } },
  { id: "bridal-1", category: "bridal", aspect: "portrait", image: { src: "/images/gallery/bridal-1.svg", alt: "Bridal makeup and hair styling result" } },
  { id: "bridal-2", category: "bridal", aspect: "landscape", image: { src: "/images/gallery/bridal-2.svg", alt: "Bridal trial session in progress" } },
  { id: "skin-1", category: "skin", aspect: "square", image: { src: "/images/gallery/skin-1.svg", alt: "Facial treatment application" } },
  { id: "skin-2", category: "skin", aspect: "portrait", image: { src: "/images/gallery/skin-2.svg", alt: "Client during a skin consultation" } },
  { id: "salon-3", category: "salon", aspect: "square", image: { src: "/images/gallery/salon-3.svg", alt: `Product shelving at ${business.name}` } },
  { id: "hair-4", category: "hair", aspect: "square", image: { src: "/images/gallery/hair-4.svg", alt: "Blow-dry finishing detail" } },
  { id: "makeup-3", category: "makeup", aspect: "landscape", image: { src: "/images/gallery/makeup-3.svg", alt: "Makeup station with product layout" } },
];

export const galleryCategories: { value: GalleryItem["category"] | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "salon", label: "Salon" },
  { value: "hair", label: "Hair" },
  { value: "makeup", label: "Makeup" },
  { value: "nails", label: "Nails" },
  { value: "bridal", label: "Bridal" },
  { value: "skin", label: "Skin" },
];
