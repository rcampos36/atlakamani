import { Reveal } from "@/components/motion/reveal";
import { ReservationForm } from "@/components/reservation/reservation-form";
import { ContactDetails } from "@/components/sections/contact-details";
import { CountryMap } from "@/components/sections/country-map";
import { PageIntro } from "@/components/sections/page-intro";
import { ButtonLink } from "@/components/ui/button";
import { getDictionary } from "@/content/dictionary";
import { roomOptions } from "@/content/rooms";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export function LocationPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <PageIntro
        title={t.location.title}
        lead={t.location.lead}
        locale={locale}
        photo="beach"
      />

      <section className="bg-sand">
        <div className="shell section-y grid grid-cols-1 items-center gap-x-10 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <CountryMap locale={locale} />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <h2 className="display-lg !text-[clamp(2.5rem,4vw,4.5rem)]">{t.location.homeTitle}</h2>
            <div className="mt-10">
              <ContactDetails locale={locale} />
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={site.google.directions} newTab={t.common.newTab}>
                {t.location.directions}
              </ButtonLink>
              <ButtonLink href={site.google.maps} variant="outline" newTab={t.common.newTab}>
                {t.location.map}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell section-y grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12">
        <Reveal className="space-y-14 lg:col-span-5">
          <div className="inlay pt-7">
            <h2 className="display-md">{t.location.flyTitle}</h2>
            <p className="mt-4 max-w-[46ch] text-bark">{t.location.flyText}</p>
          </div>
          <div className="inlay pt-7">
            <h2 className="display-md">{t.location.driveTitle}</h2>
            <p className="mt-4 max-w-[46ch] text-bark">{t.location.driveText}</p>
          </div>
        </Reveal>
        <div data-reserve-end className="lg:col-span-6 lg:col-start-7">
          <h2 className="display-lg">{t.reservation.title}</h2>
          <p className="lead mt-5 mb-10 max-w-[42ch] text-bark">{t.reservation.intro}</p>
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
