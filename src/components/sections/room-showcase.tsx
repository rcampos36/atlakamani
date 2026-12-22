"use client";

import Image from "next/image";
import { useState } from "react";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import type { Photo } from "@/content/images";

export type ShowcaseRoom = {
  id: string;
  name: string;
  description: string;
  guests: string;
  rate: number;
  image: Pick<Photo, "src" | "focus"> & { alt: string; caption: string };
};

type Props = {
  rooms: ShowcaseRoom[];
  strings: { perNight: string; reserve: string; amenities: string };
};

/** A ledger of rooms beside one large photograph that follows the pointer or focus. */
export function RoomShowcase({ rooms, strings }: Props) {
  // Starts on the quadruple room, the one room that has its own photograph.
  const [active, setActive] = useState(rooms.length - 1);
  return (
    <div className="mt-12 grid grid-cols-1 gap-10 md:mt-20 lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-5">
        <figure className="lg:sticky lg:top-28">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand lg:aspect-auto lg:h-[min(76svh,52rem)]">
            {rooms.map((room, i) => (
              <Image
                key={room.id}
                src={room.image.src}
                alt={i === active ? room.image.alt : ""}
                aria-hidden={i !== active}
                fill
                sizes="(min-width: 64rem) 40vw, 100vw"
                quality={82}
                placeholder="blur"
                className={`object-cover transition-[opacity,transform] duration-[900ms] ease-tide ${
                  i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
                style={{ objectPosition: room.image.focus }}
              />
            ))}
          </div>
          <figcaption className="mt-3 text-[0.9375rem] text-bark">{rooms[active].image.caption}</figcaption>
        </figure>
      </div>

      <ul className="lg:col-span-6 lg:col-start-7">
        {rooms.map((room, i) => (
          <li
            key={room.id}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 border-b border-driftwood/35 py-8 first:pt-0 md:py-10"
          >
            <h3 className="display-md">{room.name}</h3>
            <p className="display-md text-right lining-nums">
              <span className="sr-only">USD </span>${room.rate}
            </p>
            <p className="mt-3 max-w-[40ch] text-bark">{room.description}</p>
            <p className="mt-3 text-right text-[0.9375rem] text-bark">{strings.perNight}</p>
            <div className="col-span-2 mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <p className="text-[0.9375rem] text-bark">
                {room.guests}. {strings.amenities}
              </p>
              <ReserveButton bare room={room.id} className="text-link text-clay">
                {strings.reserve}
                <span className="sr-only"> {room.name}</span>
              </ReserveButton>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
