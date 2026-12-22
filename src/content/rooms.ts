import type { Locale, Localized } from "@/lib/i18n";
import type { PhotoKey } from "./images";

export type RoomId = "single" | "double" | "triple" | "quadruple";

export type Room = {
  id: RoomId;
  name: Localized;
  shortName: Localized;
  description: Localized;
  beds: Localized | null;
  guests: number;
  /** USD per night, breakfast and taxes included. */
  rate: number;
  photo: PhotoKey;
};

export const rooms: Room[] = [
  {
    id: "single",
    name: { es: "Habitación Sencilla", en: "Single Room" },
    shortName: { es: "Sencilla", en: "Single" },
    description: { es: "Ideal para viajar en solitario.", en: "Ideal for travelling solo." },
    beds: null,
    guests: 1,
    rate: 75,
    photo: "stonePath",
  },
  {
    id: "double",
    name: { es: "Habitación Doble", en: "Double Room" },
    shortName: { es: "Doble", en: "Double" },
    description: {
      es: "Para parejas, con cama king size sujeta a disponibilidad. También con dos camas dobles, ideal para un par de amigos.",
      en: "For couples, with a king-size bed subject to availability. Also available with two double beds, ideal for a pair of friends.",
    },
    beds: { es: "Una cama king o dos dobles", en: "One king or two doubles" },
    guests: 2,
    rate: 95,
    photo: "bathroomDetail",
  },
  {
    id: "triple",
    name: { es: "Habitación Triple", en: "Triple Room" },
    shortName: { es: "Triple", en: "Triple" },
    description: {
      es: "Dos camas dobles y una cama twin.",
      en: "Two double beds and one twin bed.",
    },
    beds: { es: "Dos dobles y una twin", en: "Two doubles and one twin" },
    guests: 3,
    rate: 125,
    photo: "roomExteriors",
  },
  {
    id: "quadruple",
    name: { es: "Habitación Cuádruple", en: "Quadruple Room" },
    shortName: { es: "Cuádruple", en: "Quadruple" },
    description: {
      es: "Dos camas twin y dos camas full size.",
      en: "Two twin beds and two full-size beds.",
    },
    beds: { es: "Dos twin y dos full", en: "Two twins and two fulls" },
    guests: 4,
    rate: 135,
    photo: "quadrupleRoom",
  },
];

export const lowestRate = Math.min(...rooms.map((r) => r.rate));

/** Choices for the reservation inquiry. */
export const roomOptions = (locale: Locale, perNight: string) =>
  rooms.map((room) => ({
    id: room.id,
    name: room.shortName[locale],
    label: `${room.shortName[locale]}, $${room.rate} ${perNight}`,
  }));
