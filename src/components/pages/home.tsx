import { GalleryPreview } from "@/components/gallery/gallery-preview";
import { galleryItems } from "@/components/gallery/types";
import { Experiences } from "@/components/sections/experiences";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { LocationSection } from "@/components/sections/location-section";
import { RestaurantFeature } from "@/components/sections/restaurant-feature";
import { Reviews } from "@/components/sections/reviews";
import { RoomsSection } from "@/components/sections/rooms-section";
import { SurfFeature } from "@/components/sections/surf-feature";
import { Welcome } from "@/components/sections/welcome";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { routes, type Locale } from "@/lib/i18n";
import { hotelJsonLd } from "@/lib/seo";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hotelJsonLd(locale)).replace(/</g, "\\u003c"),
        }}
      />
      <Hero locale={locale} />
      <Welcome locale={locale} />
      <RoomsSection locale={locale} />
      <SurfFeature locale={locale} />
      <RestaurantFeature locale={locale} />
      <section aria-labelledby="experiences-title" className="section-y">
        <div className="shell">
          <SectionHeading
            id="experiences-title"
            title={t.home.experiences.title}
            text={t.home.experiences.text}
          />
          <Experiences locale={locale} />
        </div>
      </section>
      <section aria-labelledby="gallery-title" className="pb-[clamp(5rem,11vw,11rem)]">
        <div className="shell">
          <SectionHeading id="gallery-title" title={t.home.gallery.title}>
            <TextLink href={routes.gallery[locale]}>{t.home.gallery.link}</TextLink>
          </SectionHeading>
          <GalleryPreview
            strings={t.gallery}
            items={galleryItems(locale, [
              "waveBarrel",
              "roomExteriors",
              "stonePath",
              "sunLoungers",
              "beach",
            ])}
          />
        </div>
      </section>
      <Reviews locale={locale} />
      <LocationSection locale={locale} />
      <FinalCta locale={locale} />
    </>
  );
}
