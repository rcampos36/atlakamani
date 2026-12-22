import type { StaticImageData } from "next/image";
import type { Dictionary } from "@/content/dictionary";
import { gallery, photos, type GalleryCategory, type Photo, type PhotoKey } from "@/content/images";
import type { Locale } from "@/lib/i18n";

export type GalleryStrings = Dictionary["gallery"];

export type GalleryItem = {
  id: PhotoKey;
  category: GalleryCategory;
  src: StaticImageData;
  alt: string;
  caption: string;
  focus?: string;
};

export function galleryItems(locale: Locale, only?: PhotoKey[]): GalleryItem[] {
  const toItem = (id: PhotoKey, category: GalleryCategory): GalleryItem => {
    const photo: Photo = photos[id];
    return {
      id,
      category,
      src: photo.src,
      alt: photo.alt[locale],
      caption: photo.caption[locale],
      focus: photo.focus,
    };
  };
  if (!only) return gallery.map((g) => toItem(g.photo, g.category));
  return only.map((id) => toItem(id, gallery.find((g) => g.photo === id)?.category ?? "grounds"));
}
