import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { galleryItems } from "@/components/gallery/types";
import { FinalCta } from "@/components/sections/final-cta";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";

export function GalleryPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <div className="shell pt-32 pb-[clamp(6rem,13vw,14rem)] md:pt-48">
        <h1 className="enter display-xl max-w-[11ch]">{t.gallery.title}</h1>
        <p className="enter lead mt-6 mb-10 max-w-[44ch] text-bark md:mb-16">{t.gallery.lead}</p>
        <GalleryGrid items={galleryItems(locale)} strings={t.gallery} />
      </div>
      <FinalCta locale={locale} ending="quiet" />
    </>
  );
}
