"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import type { Photo } from "@/content/images";

export type ShowcaseRoom = {
  id: string;
  name: string;
  detail: string;
  rate: number;
  image: Pick<Photo, "src" | "focus"> & { alt: string; caption: string };
};

type Props = {
  rooms: ShowcaseRoom[];
  strings: { perNight: string; reserve: string };
  heading: ReactNode;
  footnote: ReactNode;
};

/** The rooms as a short list beside a photograph as tall as the screen, which follows the pointer. */
export function RoomShowcase({ rooms, strings, heading, footnote }: Props) {
  // Starts on the quadruple room, the one room that has its own photograph.
  const [active, setActive] = useState(rooms.length - 1);
  // Below this width the photograph sits above the list, where a change would go unseen.
  const showBeside = (i: number) => {
    if (window.matchMedia("(min-width: 64rem)").matches) setActive(i);
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12">
      <div className="edge-l max-lg:edge-r max-lg:pb-12 lg:col-span-5 lg:pt-[12vh]">{heading}</div>

      <figure className="relative ml-[var(--edge)] lg:sticky lg:top-0 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:ml-0 lg:self-start">
        <div className="relative aspect-[4/5] overflow-hidden bg-sand lg:aspect-auto lg:h-[calc(100svh-3.5rem)]">
          {rooms.map((room, i) => (
            <Image
              key={room.id}
              src={room.image.src}
              alt={i === active ? room.image.alt : ""}
              aria-hidden={i !== active}
              fill
              sizes="(min-width: 64rem) 58vw, 80vw"
              quality={82}
              placeholder="blur"
              className={`object-cover transition-[opacity,scale] duration-[1200ms] ease-tide ${
                i === active ? "scale-100 opacity-100" : "scale-105 opacity-0 max-lg:hidden"
              }`}
              style={{ objectPosition: room.image.focus }}
            />
          ))}
        </div>
        <figcaption className="mt-3 text-[0.9375rem] text-bark">
          {rooms[active].image.caption}
        </figcaption>
      </figure>

      <div className="edge-l max-lg:edge-r pt-14 lg:col-span-5 lg:pt-20 lg:pb-[12vh]">
        <ul className="space-y-9 lg:space-y-14">
          {rooms.map((room, i) => (
            <li
              key={room.id}
              onMouseEnter={() => showBeside(i)}
              onFocus={() => showBeside(i)}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6"
            >
              <h3
                className={`display-md transition-colors duration-500 ${i === active ? "lg:text-clay" : ""}`}
              >
                {room.name}
              </h3>
              <p className="display-md text-right">
                <span className="sr-only">USD </span>${room.rate}
                <span className="sr-only"> {strings.perNight}</span>
              </p>
              <p className="mt-1.5 max-w-[34ch] text-bark">{room.detail}</p>
              <ReserveButton bare room={room.id} className="text-link justify-self-end">
                {strings.reserve}
                <span className="sr-only"> {room.name}</span>
              </ReserveButton>
            </li>
          ))}
        </ul>
        <div className="mt-14 lg:mt-20">{footnote}</div>
      </div>
    </div>
  );
}
