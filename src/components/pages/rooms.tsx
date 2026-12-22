import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { Photo } from "@/components/ui/photo";
import { getDictionary } from "@/content/dictionary";
import { photos } from "@/content/images";
import { rooms } from "@/content/rooms";
import { sentenceList, type Locale } from "@/lib/i18n";

export function RoomsPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const label = "text-[0.9375rem] text-bark";
  return (
    <>
      <PageIntro title={t.rooms.title} lead={t.rooms.lead} locale={locale} photo="quadrupleRoom" />

      <div className="shell section-y">
        <Reveal className="inlay pt-6">
          <p className="max-w-[70ch] text-bark">{t.common.ratesNote}</p>
        </Reveal>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-36">
          {rooms.map((room, i) => {
            const flipped = i % 2 === 1;
            return (
              <article
                key={room.id}
                id={room.id}
                className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-12 md:items-end"
              >
                <figure
                  className={
                    flipped ? "md:order-2 md:col-span-6 md:col-start-7" : "md:col-span-5"
                  }
                >
                  <ImageReveal className={`relative ${flipped ? "aspect-[5/6]" : "aspect-[4/5]"}`}>
                    <Photo photo={room.photo} locale={locale} sizes="(min-width: 48rem) 50vw, 100vw" />
                  </ImageReveal>
                  <figcaption className={`mt-3 ${label}`}>
                    {photos[room.photo].caption[locale]}
                  </figcaption>
                </figure>
                <Reveal className={flipped ? "md:order-1 md:col-span-5" : "md:col-span-6 md:col-start-7"}>
                  <h2 className="display-lg">{room.name[locale]}</h2>
                  <p className="lead mt-5 max-w-[42ch] text-bark">{room.description[locale]}</p>
                  <p className="mt-8 flex items-baseline gap-3">
                    <span className="display-lg lining-nums">${room.rate}</span>
                    <span className="text-bark">USD {t.common.perNight}</span>
                  </p>
                  <dl className="mt-6 divide-y divide-driftwood/35 border-y border-driftwood/35">
                    {[
                      [
                        t.rooms.guestsLabel,
                        `${room.guests} ${room.guests === 1 ? t.common.guest : t.common.guests}`,
                      ],
                      ...(room.beds ? [[t.rooms.bedsLabel, room.beds[locale]]] : []),
                      [t.rooms.includesLabel, sentenceList(t.common.amenities)],
                    ].map(([term, value]) => (
                      <div key={term} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
                        <dt className="text-bark">{term}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ReserveButton room={room.id} className="mt-8 max-sm:w-full">
                    {t.rooms.reserve}
                  </ReserveButton>
                </Reveal>
              </article>
            );
          })}
        </div>
        <p className={`mt-20 max-w-[60ch] ${label}`}>{t.rooms.photoNote}</p>
      </div>
      <FinalCta locale={locale} photo="courtyard" />
    </>
  );
}
