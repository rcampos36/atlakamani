import { PhotoRows } from "@/components/gallery/photo-rows";
import { galleryItems } from "@/components/gallery/types";
import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/scroll-effects";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { LocationSection } from "@/components/sections/location-section";
import { RestaurantFeature } from "@/components/sections/restaurant-feature";
import { Reviews } from "@/components/sections/reviews";
import { RoomsSection } from "@/components/sections/rooms-section";
import { ServiceIndex } from "@/components/sections/service-index";
import { SurfFeature } from "@/components/sections/surf-feature";
import { Welcome } from "@/components/sections/welcome";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { serviceOrder } from "@/content/services";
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

      <section aria-labelledby="experiences-title" className="pt-24 lg:pt-0">
        <div className="lg:grid lg:min-h-[clamp(26rem,42vw,44rem)] lg:grid-cols-12 lg:items-end">
          <Reveal className="edge-l edge-r lg:col-span-5 lg:col-start-8 lg:pb-24 lg:pl-0">
            <h2 id="experiences-title" className="display-lg max-w-[9ch]">
              {t.home.experiences.title}
            </h2>
          </Reveal>
        </div>
        <Parallax className="mt-14 h-[max(78svh,30rem)] lg:mt-0 lg:h-[max(94svh,44rem)]">
          <Photo
            photo="poolHammocks"
            locale={locale}
            focus="50% 86%"
            sizes="(min-width: 48rem) 100vw, 160vw"
          />
        </Parallax>
        <div className="shell pt-[clamp(4rem,9vw,10rem)] lg:pl-[calc(var(--edge)+8vw)]">
          <ServiceIndex locale={locale} ids={serviceOrder} />
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="pt-[clamp(6rem,13vw,14rem)]">
        <Reveal className="shell mb-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 md:mb-14">
          <h2 id="gallery-title" className="display-lg">
            {t.home.gallery.title}
          </h2>
          <TextLink href={routes.gallery[locale]}>{t.home.gallery.link}</TextLink>
        </Reveal>
        <PhotoRows
          bleed
          rhythm={[3]}
          strings={t.gallery}
          items={galleryItems(locale, ["waveBarrel", "stonePath", "sunLoungers"])}
        />
      </section>

      <Reviews locale={locale} />
      <LocationSection locale={locale} />
      <FinalCta locale={locale} />
    </>
  );
}
