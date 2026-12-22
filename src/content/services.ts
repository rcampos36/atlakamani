import type { Localized } from "@/lib/i18n";
import type { PhotoKey } from "./images";

export type ServiceId = "boards" | "scooters" | "massage" | "pool" | "transfer" | "relax";

export type Service = {
  id: ServiceId;
  name: Localized;
  description: Localized;
  price: Localized | null;
};

export const services: Record<ServiceId, Service> = {
  boards: {
    id: "boards",
    name: { es: "Alquiler de tablas", en: "Surfboard rentals" },
    description: {
      es: "Tablas de surf en variedad de tamaños, para todos los niveles.",
      en: "Surfboards in a range of sizes, for every level.",
    },
    price: { es: "Desde $12 por día", en: "From $12 per day" },
  },
  scooters: {
    id: "scooters",
    name: { es: "Alquiler de motos", en: "Scooter rentals" },
    description: {
      es: "Recorre las playas cercanas y los miradores en nuestras scooters automáticas.",
      en: "Explore nearby beaches and lookouts on our automatic scooters.",
    },
    price: { es: "Desde $25 por día", en: "From $25 per day" },
  },
  pool: {
    id: "pool",
    name: { es: "Piscina", en: "Swimming pool" },
    description: {
      es: "Agua fresca a la sombra de los mangos, para antes o después del mar.",
      en: "Cool water in the shade of the mango trees, before or after the sea.",
    },
    price: null,
  },
  relax: {
    id: "relax",
    name: { es: "Áreas de descanso", en: "Relaxation areas" },
    description: {
      es: "Hamacas, camastros y sombrillas alrededor del patio.",
      en: "Hammocks, loungers and umbrellas around the patio.",
    },
    price: null,
  },
  massage: {
    id: "massage",
    name: { es: "Masajes", en: "Massages" },
    description: {
      es: "Relaja los hombros después de una sesión larga. Bajo solicitud.",
      en: "Loosen your shoulders after a long session. On request.",
    },
    price: { es: "Desde $40 por hora", en: "From $40 per hour" },
  },
  transfer: {
    id: "transfer",
    name: { es: "Traslado al aeropuerto", en: "Airport transportation" },
    description: {
      es: "Transporte desde y hacia el aeropuerto y la zona de La Libertad, coordinado con anticipación.",
      en: "Transport to and from the airport and the La Libertad area, arranged in advance.",
    },
    price: { es: "$120 por trayecto", en: "$120 each way" },
  },
};

export const experienceRows: { photo: PhotoKey; services: ServiceId[] }[] = [
  { photo: "boardRackThatch", services: ["boards", "scooters"] },
  { photo: "poolHammocks", services: ["pool", "relax"] },
  { photo: "beach", services: ["massage", "transfer"] },
];

export type Meal = {
  id: "breakfast" | "lunch" | "dinner";
  name: Localized;
  note: Localized;
  /** 24h decimal hours, used to draw the day line and the structured data. */
  from: number;
  to: number;
};

export const meals: Meal[] = [
  {
    id: "breakfast",
    name: { es: "Desayuno", en: "Breakfast" },
    note: { es: "Incluido en tu reserva", en: "Included with your stay" },
    from: 8,
    to: 10.5,
  },
  {
    id: "lunch",
    name: { es: "Almuerzo", en: "Lunch" },
    note: { es: "Todos los días", en: "Every day" },
    from: 11,
    to: 15,
  },
  {
    id: "dinner",
    name: { es: "Cena", en: "Dinner" },
    note: { es: "Todos los días", en: "Every day" },
    from: 18,
    to: 20,
  },
];

export const breakfasts: Localized[] = [
  { es: "Típico salvadoreño", en: "Traditional Salvadoran" },
  { es: "Tostada francesa", en: "French toast" },
  { es: "Pancakes", en: "Pancakes" },
];

export function formatHour(hour: number, locale: "es" | "en") {
  const h = Math.floor(hour);
  const minutes = String(Math.round((hour - h) * 60)).padStart(2, "0");
  const suffix = h < 12 ? { es: "a.m.", en: "am" } : { es: "p.m.", en: "pm" };
  return `${h % 12 || 12}:${minutes}\u00a0${suffix[locale]}`;
}
