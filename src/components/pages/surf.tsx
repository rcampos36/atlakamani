import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/scroll-effects";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import { FinalCta } from "@/components/sections/final-cta";
import { ServiceIndex } from "@/components/sections/service-index";
import { Photo } from "@/components/ui/photo";
import { getDictionary } from "@/content/dictionary";
import { serviceOrder, services } from "@/content/services";
import type { Locale } from "@/lib/i18n";

export function SurfPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      {/* The overcast sky of the photograph is the same ivory as the page, so one runs into the other. */}
      <section className="relative overflow-hidden pt-28 md:pt-44">
        <div className="shell relative z-10 grid grid-cols-1 items-end gap-x-10 gap-y-7 lg:grid-cols-12">
          <h1 className="enter display-xl max-w-[15ch] sm:!text-[clamp(3.5rem,7.6vw,9.5rem)] lg:col-span-8">
            {t.surf.title}
          </h1>
          <p className="enter lead max-w-[36ch] text-bark lg:col-span-4">{t.surf.lead}</p>
        </div>
        <div className="relative -mt-[34vw] aspect-[4/5] mask-t-from-60% mask-t-to-100% sm:-mt-[18vw] sm:aspect-[3/2]">
          <Photo
            photo="waveBarrel"
            locale={locale}
            preload
            focus="42% 50%"
            sizes="(min-width: 40rem) 100vw, 140vw"
          />
        </div>
      </section>

      <section aria-labelledby="boards-title" className="grid grid-cols-12 gap-y-12 pt-[clamp(5rem,13vw,14rem)]">
        <ImageReveal className="col-span-11 aspect-[3/4] md:col-span-7">
          <Photo photo="boardRackClose" locale={locale} sizes="(min-width: 48rem) 59vw, 75vw" />
        </ImageReveal>
        <Reveal className="edge-r max-md:edge-l col-span-12 md:col-span-4 md:col-start-9 md:self-center">
          <h2 id="boards-title" className="display-lg">
            {t.surf.boardsTitle}
          </h2>
          <p className="lead mt-6 max-w-[34ch] text-bark">{t.surf.boardsText}</p>
          <p className="display-md mt-8 text-clay">{services.boards.price?.[locale]}</p>
          <ReserveButton className="mt-7">{t.common.reserve}</ReserveButton>
        </Reveal>
      </section>

      <section aria-labelledby="more-title" className="pt-[clamp(5rem,13vw,14rem)]">
        <Parallax className="h-[max(80svh,30rem)] lg:h-[max(100svh,44rem)]">
          <Photo photo="paddlingOut" locale={locale} sizes="(min-width: 48rem) 110vw, 200vw" />
        </Parallax>
        <div className="shell section-y">
          <Reveal>
            <h2 id="more-title" className="display-lg mb-14 max-w-[13ch] md:mb-24">
              {t.surf.moreTitle}
            </h2>
          </Reveal>
          <div className="lg:pl-[8vw]">
            <ServiceIndex locale={locale} ids={serviceOrder.filter((id) => id !== "boards")} />
            <p className="mt-16 max-w-[56ch] text-[0.9375rem] text-bark">{t.surf.safety}</p>
          </div>
        </div>
      </section>
      <FinalCta locale={locale} />
    </>
  );
}
