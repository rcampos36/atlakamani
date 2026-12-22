import type { Locale } from "@/lib/i18n";

/**
 * Only add reviews that can be traced to a real, public source.
 *
 * The previous website rotated eleven unsigned quotes ("Recent guest",
 * "Verified stay"...) with no name, date or link. They could not be verified,
 * so none were carried over. While this list is empty the section invites
 * people to read and write reviews on Google instead.
 */
export type Review = {
  quote: string;
  author: string;
  source: "Google" | "Airbnb" | "Booking.com" | "Tripadvisor";
  /** Link to the original review. */
  url: string;
  /** Language the review was written in. */
  lang: Locale | "pt";
};

export const reviews: Review[] = [];
