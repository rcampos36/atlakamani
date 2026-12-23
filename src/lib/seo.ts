import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionary";
import { rooms, lowestRate } from "@/content/rooms";
import { meals, services } from "@/content/services";
import { site } from "@/content/site";
import { routes, type Locale, type PageKey } from "./i18n";

const ogImages: Record<PageKey, string> = {
  home: "home",
  about: "about",
  rooms: "rooms",
  restaurant: "restaurant",
  surf: "surf",
  gallery: "gallery",
  location: "location",
  privacy: "home",
  terms: "home",
};

export function languageAlternates(page: PageKey) {
  return {
    es: `${site.url}${routes[page].es}`,
    en: `${site.url}${routes[page].en}`,
    "x-default": `${site.url}${routes[page].es}`,
  };
}

export function buildMetadata(page: PageKey, locale: Locale): Metadata {
  const { title, description } = getDictionary(locale).meta[page];
  const url = `${site.url}${routes[page][locale]}`;
  const image = {
    url: `/images/og/${ogImages[page]}.jpg`,
    width: 1200,
    height: 630,
    alt: site.legalName,
  };
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    openGraph: {
      type: "website",
      siteName: site.legalName,
      title,
      description,
      url,
      locale: locale === "es" ? "es_SV" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_SV",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

const time = (h: number) =>
  `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

/** Schema.org data. Only facts the resort publishes: no ratings, no star class. */
export function hotelJsonLd(locale: Locale) {
  const t = getDictionary(locale);
  const address = {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  };
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `${site.url}/#hotel`,
    name: site.legalName,
    alternateName: site.name,
    description: t.meta.home.description,
    url: `${site.url}${routes.home[locale]}`,
    telephone: site.phone.e164,
    image: ["home", "about", "rooms", "gallery"].map((n) => `${site.url}/images/og/${n}.jpg`),
    logo: `${site.url}/images/branding/atlakamani-logo.png`,
    address,
    geo: { "@type": "GeoCoordinates", ...site.geo },
    hasMap: site.google.maps,
    sameAs: [site.instagram.url],
    priceRange: `$${lowestRate}–$${Math.max(...rooms.map((r) => r.rate))}`,
    currenciesAccepted: "USD",
    amenityFeature: [...t.common.amenities, services.pool.name[locale]].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    containsPlace: [
      ...rooms.map((room) => ({
        "@type": "HotelRoom",
        name: room.name[locale],
        description: room.description[locale],
        occupancy: { "@type": "QuantitativeValue", maxValue: room.guests, unitCode: "C62" },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: room.rate,
            priceCurrency: "USD",
            unitCode: "DAY",
          },
        },
      })),
      {
        "@type": "Restaurant",
        name: `${t.nav.restaurant} ${site.name}`,
        address,
        telephone: site.phone.e164,
        url: `${site.url}${routes.restaurant[locale]}`,
        openingHoursSpecification: meals.map((meal) => ({
          "@type": "OpeningHoursSpecification",
          name: meal.name[locale],
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: time(meal.from),
          closes: time(meal.to),
        })),
      },
    ],
  };
}
