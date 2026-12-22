/**
 * Business facts. Everything here comes from the resort's existing website,
 * except `geo`, which comes from its Google Maps listing.
 */
export const site = {
  name: "Atlakamani",
  legalName: "Atlakamani Surf Resort",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://atlakamani.com").replace(/\/$/, ""),
  phone: { display: "+503 7148 8025", e164: "+50371488025", whatsapp: "50371488025" },
  instagram: {
    handle: "@atlakamanisurfingresort_",
    url: "https://www.instagram.com/atlakamanisurfingresort_/",
  },
  address: {
    street: "Caserío Conchaguita, Playa Las Flores",
    city: "Chirilagua",
    region: "San Miguel",
    country: "El Salvador",
    countryCode: "SV",
  },
  geo: { latitude: 13.1712669, longitude: -88.1199916 },
  google: {
    maps: "https://www.google.com/maps/search/?api=1&query=Hotel+Atlakamani&query_place_id=ChIJjXZ6Dunfeo8RLlUqQbw48PY",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Hotel+Atlakamani&destination_place_id=ChIJjXZ6Dunfeo8RLlUqQbw48PY",
    writeReview:
      "https://search.google.com/local/writereview?placeid=ChIJjXZ6Dunfeo8RLlUqQbw48PY",
  },
  /**
   * Optional hero video. Put an original resort clip in /public/video and set
   * its path here, e.g. "/video/hero.mp4". The photograph stays as fallback.
   */
  heroVideo: null as string | null,
} as const;
