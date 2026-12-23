import { Reveal } from "@/components/motion/reveal";
import { ReservationForm } from "@/components/reservation/reservation-form";
import { ContactDetails } from "@/components/sections/contact-details";
import { CountryMap } from "@/components/sections/country-map";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { roomOptions } from "@/content/rooms";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export function LocationPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <div className="relative h-[52svh] min-h-72 overflow-hidden md:h-[74svh]">
        <Photo
          photo="shore"
          locale={locale}
          preload
          sizes="(min-width: 48rem) 112vw, 150vw"
          className="enter-image"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(20_41_47/0.7),rgb(20_41_47/0)_34%)]"
        />
      </div>
      <section className="shell pt-12 pb-[clamp(5rem,11vw,12rem)] md:pt-20">
        <h1 className="enter display-xl max-w-[13ch]">{t.location.title}</h1>
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:col-start-4">
            <ContactDetails locale={locale} />
          </div>
          <div className="flex flex-wrap items-center gap-x-9 gap-y-3 lg:col-span-9 lg:col-start-4">
            <ButtonLink href={site.google.directions} newTab={t.common.newTab}>
              {t.location.directions}
            </ButtonLink>
            <TextLink href={site.google.maps} newTab={t.common.newTab}>
              {t.location.map}
            </TextLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-title" className="section-y bg-sand">
        <div className="shell grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <h2 id="map-title" className="sr-only">
              {t.location.homeTitle}
            </h2>
            <CountryMap locale={locale} />
          </Reveal>
          <Reveal className="space-y-12 lg:col-span-4 lg:self-end">
            {[
              [t.location.flyTitle, t.location.flyText],
              [t.location.driveTitle, t.location.driveText],
            ].map(([title, text]) => (
              <div key={title}>
                <h3 className="display-md">{title}</h3>
                <p className="mt-3 max-w-[42ch] text-bark">{text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section
        data-reserve-end
        className="shell section-y grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <h2 className="display-lg">{t.reservation.title}</h2>
          <p className="lead mt-6 max-w-[32ch] text-bark">{t.reservation.intro}</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
          <ReservationForm
            strings={t.reservation}
            rooms={roomOptions(locale, t.common.perNight)}
            locale={locale}
          />
        </div>
      </section>
    </>
  );
}
