import { getDictionary } from "@/content/dictionary";
import { photos, type Photo } from "@/content/images";
import { rooms } from "@/content/rooms";
import { TextLink } from "@/components/ui/text-link";
import { routes, type Locale } from "@/lib/i18n";
import { RoomShowcase } from "./room-showcase";

export function RoomsSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const items = rooms.map((room) => {
    const photo: Photo = photos[room.photo];
    const guests = `${room.guests} ${room.guests === 1 ? t.common.guest : t.common.guests}`;
    return {
      id: room.id,
      name: room.name[locale],
      detail: room.beds ? `${guests}. ${room.beds[locale]}` : guests,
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
    <section aria-labelledby="rooms-title" className="pt-[clamp(5rem,17vw,18rem)]">
      <RoomShowcase
        rooms={items}
        strings={{ perNight: t.common.perNight, reserve: t.common.reserve }}
        heading={
          <>
            <h2 id="rooms-title" className="display-lg">
              {t.home.rooms.title}
            </h2>
            <p className="lead mt-6 max-w-[34ch] text-bark">{t.home.rooms.text}</p>
          </>
        }
        footnote={
          <>
            <p className="max-w-[52ch] text-[0.9375rem] text-bark">{t.common.ratesNote}</p>
            <TextLink href={routes.rooms[locale]} className="mt-3">
              {t.home.rooms.link}
            </TextLink>
          </>
        }
      />
    </section>
  );
}
