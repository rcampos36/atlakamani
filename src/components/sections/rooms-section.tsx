import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { photos, type Photo } from "@/content/images";
import { rooms } from "@/content/rooms";
import { routes, sentenceList, type Locale } from "@/lib/i18n";
import { RoomShowcase } from "./room-showcase";

export function RoomsSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const items = rooms.map((room) => {
    const photo: Photo = photos[room.photo];
    return {
      id: room.id,
      name: room.name[locale],
      description: room.description[locale],
      guests: `${room.guests} ${room.guests === 1 ? t.common.guest : t.common.guests}`,
      rate: room.rate,
      image: {
        src: photo.src,
        focus: photo.focus,
        alt: photo.alt[locale],
        caption: photo.caption[locale],
      },
    };
  });
  return (
    <section aria-labelledby="rooms-title" className="section-y">
      <div className="shell">
        <SectionHeading id="rooms-title" title={t.home.rooms.title} text={t.home.rooms.text} />
        <RoomShowcase
          rooms={items}
          strings={{
            perNight: t.common.perNight,
            reserve: t.common.reserve,
            amenities: sentenceList(t.common.amenities),
          }}
        />
        <Reveal className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="max-w-[60ch] text-[0.9375rem] text-bark">{t.common.ratesNote}</p>
            <TextLink href={routes.rooms[locale]} className="mt-4">
              {t.home.rooms.link}
            </TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
