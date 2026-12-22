import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { galleryItems } from "@/components/gallery/types";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";

export function GalleryPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <PageIntro title={t.gallery.title} lead={t.gallery.lead} locale={locale} layout="none" />
      <div className="shell pb-[clamp(5rem,11vw,11rem)]">
        <GalleryGrid items={galleryItems(locale)} strings={t.gallery} />
      </div>
      <FinalCta locale={locale} />
    </>
  );
}
