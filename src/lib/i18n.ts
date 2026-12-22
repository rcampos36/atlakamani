export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export type Localized<T = string> = Record<Locale, T>;

export const routes = {
  home: { es: "/", en: "/en" },
  about: { es: "/nosotros", en: "/en/about" },
  rooms: { es: "/habitaciones", en: "/en/rooms" },
  restaurant: { es: "/restaurante", en: "/en/restaurant" },
  surf: { es: "/surf", en: "/en/surf" },
  gallery: { es: "/galeria", en: "/en/gallery" },
  location: { es: "/ubicacion", en: "/en/location" },
  privacy: { es: "/privacidad", en: "/en/privacy" },
  terms: { es: "/terminos", en: "/en/terms" },
} as const satisfies Record<string, Localized>;

export type PageKey = keyof typeof routes;
export const pageKeys = Object.keys(routes) as PageKey[];
export const navPages = ["about", "rooms", "restaurant", "surf", "gallery", "location"] as const;

/** Finds the same page in another language. */
export function translatePath(pathname: string, target: Locale): string {
  const clean = pathname.replace(/\/$/, "") || "/";
  const key = pageKeys.find((k) => locales.some((l) => routes[k][l] === clean));
  return routes[key ?? "home"][target];
}

/** ["Air conditioning", "Private bathroom"] becomes "Air conditioning, private bathroom". */
export const sentenceList = (items: string[]) =>
  items.map((item, i) => (i === 0 ? item : item[0].toLowerCase() + item.slice(1))).join(", ");
