import Image from "next/image";
import { photos, type Photo as PhotoData, type PhotoKey } from "@/content/images";
import type { Locale } from "@/lib/i18n";

type Props = {
  photo: PhotoKey;
  locale: Locale;
  sizes: string;
  className?: string;
  focus?: string;
  preload?: boolean;
  /** Use when the same information is already in nearby text. */
  decorative?: boolean;
};

/** Fills its positioned parent. The parent sets the aspect ratio. */
export function Photo({ photo, locale, sizes, className = "", focus, preload, decorative }: Props) {
  const data: PhotoData = photos[photo];
  return (
    <Image
      src={data.src}
      alt={decorative ? "" : data.alt[locale]}
      fill
      sizes={sizes}
      quality={82}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      placeholder={preload ? "empty" : "blur"}
      className={`object-cover ${className}`}
      style={{ objectPosition: focus ?? data.focus ?? "center" }}
    />
  );
}
