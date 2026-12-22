import { site } from "@/content/site";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "./i18n";

export type Inquiry = { arrival?: string; departure?: string; guests?: string; room?: string };

const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "es" ? "es-SV" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

export function buildInquiryMessage(
  inquiry: Inquiry,
  strings: Dictionary["reservation"]["message"],
  locale: Locale,
) {
  const details = [
    inquiry.arrival && `${strings.arrival}: ${formatDate(inquiry.arrival, locale)}`,
    inquiry.departure && `${strings.departure}: ${formatDate(inquiry.departure, locale)}`,
    inquiry.guests && `${strings.guests}: ${inquiry.guests}`,
    inquiry.room && `${strings.room}: ${inquiry.room}`,
  ].filter(Boolean);
  return [strings.greeting, details.join("\n"), strings.closing].filter(Boolean).join("\n\n");
}

export const whatsappUrl = (message?: string) =>
  `https://wa.me/${site.phone.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
