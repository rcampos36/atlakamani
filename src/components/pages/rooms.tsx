import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import { FinalCta } from "@/components/sections/final-cta";
import { Photo } from "@/components/ui/photo";
import { getDictionary } from "@/content/dictionary";
import { photos, type PhotoKey } from "@/content/images";
import { rooms, type Room } from "@/content/rooms";
import type { Locale } from "@/lib/i18n";

function RoomText({ room, locale }: { room: Room; locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <Reveal>
      <h2 className="display-lg !text-[clamp(2.25rem,4.2vw,4.75rem)]">{room.name[locale]}</h2>
      <p className="mt-3 flex items-baseline gap-2.5">
        <span className="display-md text-clay">${room.rate}</span>
        <span className="text-bark">USD {t.common.perNight}</span>
      </p>
      <p className="mt-5 max-w-[38ch]">{room.description[locale]}</p>
      <p className="mt-1 text-bark">
        {room.guests} {room.guests === 1 ? t.common.guest : t.common.guests}
      </p>
      <ReserveButton room={room.id} className="mt-7 md:max-lg:!px-3 md:max-lg:whitespace-nowrap">
        {t.rooms.reserve}
      </ReserveButton>
    </Reveal>
  );
}

function Caption({ photo, locale }: { photo: PhotoKey; locale: Locale }) {
  return (
    <figcaption className="mt-3 text-[0.9375rem] text-bark">{photos[photo].caption[locale]}</figcaption>
  );
}

export function RoomsPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [single, double, triple, quadruple] = rooms;
  return (
    <>
      <section className="pt-28 md:pt-48">
        <h1 className="enter shell display-xl">
          <span className="block max-w-[12ch]">{t.rooms.title}</span>
        </h1>
        <div className="mt-8 grid grid-cols-12 items-end gap-y-8 md:mt-20">
          <div className="relative col-span-11 aspect-[4/5] overflow-hidden md:col-span-8 md:aspect-[6/5]">
            <Photo
              photo="roomExteriors"
              locale={locale}
              focus="50% 46%"
              preload
              sizes="(min-width: 48rem) 68vw, 75vw"
              className="enter-image"
            />
          </div>
          <div className="edge-r max-md:edge-l col-span-12 md:col-span-4 md:pl-10 lg:pl-16">
            <p className="lead max-w-[32ch]">{t.rooms.lead}</p>
            {/* On phones the rooms are several screens apart, so the rates come first and lead to each one. */}
            <nav aria-label={t.home.rooms.title} className="mt-8 md:hidden">
              <ul>
                {rooms.map((room) => (
                  <li key={room.id}>
                    <a
                      href={`#${room.id}`}
                      className="display-md flex min-h-13 items-center justify-between gap-6 active:text-clay"
                    >
                      {room.name[locale]}
                      <span className="text-clay">
                        <span className="sr-only">USD </span>${room.rate}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="mt-6 max-w-[42ch] text-[0.9375rem] text-bark">{t.common.ratesNote}</p>
          </div>
        </div>
      </section>

      {/* Two pictures out of step, each with its room written below. */}
      <div className="grid grid-cols-12 items-start gap-y-16 pt-[clamp(5rem,13vw,14rem)]">
        <article id={single.id} className="col-span-12 md:col-span-6 lg:col-span-5 lg:col-start-2">
          <figure>
            <ImageReveal className="aspect-[4/5] max-md:ml-[16.6%] md:ml-[var(--edge)] lg:ml-0">
              <Photo photo={single.photo} locale={locale} sizes="(min-width: 48rem) 45vw, 68vw" />
            </ImageReveal>
            <div className="max-md:ml-[16.6%] md:ml-[var(--edge)] lg:ml-0">
              <Caption photo={single.photo} locale={locale} />
            </div>
          </figure>
          <div className="edge-l max-md:edge-r mt-8 lg:pl-0">
            <RoomText room={single} locale={locale} />
          </div>
        </article>
        <article
          id={double.id}
          className="col-span-12 md:col-span-5 md:col-start-8 md:mt-56 lg:col-span-4 lg:col-start-8 lg:mt-80"
        >
          <figure className="edge-l md:pl-0 md:max-lg:edge-r">
            <ImageReveal className="aspect-[5/6] max-md:mr-[25%]">
              <Photo photo={double.photo} locale={locale} sizes="(min-width: 48rem) 38vw, 62vw" />
            </ImageReveal>
            <Caption photo={double.photo} locale={locale} />
          </figure>
          <div className="edge-r max-md:edge-l mt-8 lg:pr-0">
            <RoomText room={double} locale={locale} />
          </div>
        </article>
      </div>

      {/* The one photographed bedroom sleeps four, so it accompanies the two larger rooms. */}
      <div className="grid grid-cols-12 gap-y-14 pt-[clamp(5rem,13vw,14rem)]">
        <figure className="col-span-12 md:col-span-7">
          <ImageReveal className="aspect-[4/5] lg:aspect-[8/9]">
            <Photo photo="quadrupleRoom" locale={locale} sizes="(min-width: 48rem) 59vw, 80vw" />
          </ImageReveal>
          <div className="edge-l">
            <Caption photo="quadrupleRoom" locale={locale} />
          </div>
        </figure>
        <div className="edge-r max-md:edge-l col-span-12 flex flex-col justify-between gap-20 md:col-span-4 md:col-start-9 md:pb-10">
          {[triple, quadruple].map((room) => (
            <article key={room.id} id={room.id}>
              <RoomText room={room} locale={locale} />
            </article>
          ))}
        </div>
      </div>

      <div className="shell pt-14 pb-[clamp(5rem,11vw,12rem)]">
        <p className="max-w-[60ch] text-[0.9375rem] text-bark lg:ml-[66.6%] lg:max-w-[40ch]">{t.rooms.photoNote}</p>
      </div>
      <FinalCta locale={locale} ending="photo" photo="courtyard" focus="50% 36%" />
    </>
  );
}
