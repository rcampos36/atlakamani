"use client";

import { useId, useState, useSyncExternalStore } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buttonClass } from "@/components/ui/button";
import type { Dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import { buildInquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export type ReservationStrings = Dictionary["reservation"];
export type RoomOption = { id: string; name: string; label: string };

type Props = {
  strings: ReservationStrings;
  rooms: RoomOption[];
  locale: Locale;
  initialRoom?: string;
};

function localToday() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-");
}

const noSubscription = () => () => {};

function nextDay(iso: string) {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function ReservationForm({ strings, rooms, locale, initialRoom = "" }: Props) {
  const id = useId();
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("");
  const [room, setRoom] = useState(initialRoom);
  // Undefined on the server, so the static HTML never holds a stale date.
  const today = useSyncExternalStore(noSubscription, localToday, () => undefined);

  const pastArrival = Boolean(arrival && today && arrival < today);
  const wrongOrder = Boolean(arrival && departure && departure <= arrival);
  const pastDeparture = Boolean(!arrival && departure && today && departure <= today);
  const error = pastArrival
    ? strings.pastError
    : wrongOrder || pastDeparture
      ? strings.dateError
      : null;

  const message = buildInquiryMessage(
    { arrival, departure, guests, room: rooms.find((r) => r.id === room)?.name },
    strings.message,
    locale,
  );

  return (
    <form
      action={`https://wa.me/${site.phone.whatsapp}`}
      method="get"
      target="_blank"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (error) {
          document.getElementById(`${id}-${pastArrival ? "arrival" : "departure"}`)?.focus();
          return;
        }
        window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
      }}
    >
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-arrival`} className="text-[0.9375rem] text-bark">
            {strings.arrival}
          </label>
          <input
            id={`${id}-arrival`}
            type="date"
            className="field"
            min={today}
            value={arrival}
            onChange={(e) => setArrival(e.target.value)}
            aria-invalid={pastArrival}
            aria-describedby={`${id}-error`}
          />
        </div>
        <div>
          <label htmlFor={`${id}-departure`} className="text-[0.9375rem] text-bark">
            {strings.departure}
          </label>
          <input
            id={`${id}-departure`}
            type="date"
            className="field"
            min={arrival ? nextDay(arrival) : today}
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
            aria-invalid={wrongOrder || pastDeparture}
            aria-describedby={`${id}-error`}
          />
        </div>
        <div>
          <label htmlFor={`${id}-guests`} className="text-[0.9375rem] text-bark">
            {strings.guests}
          </label>
          <select
            id={`${id}-guests`}
            className="field select-chevron"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="">{strings.anyGuests}</option>
            {["1", "2", "3", "4"].map((n) => (
              <option key={n}>{n}</option>
            ))}
            <option>{strings.more}</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-room`} className="text-[0.9375rem] text-bark">
            {strings.room}
          </label>
          <select
            id={`${id}-room`}
            className="field select-chevron"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          >
            <option value="">{strings.anyRoom}</option>
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p id={`${id}-error`} role="alert" className="mt-4 min-h-6 text-[0.9375rem] font-medium text-clay">
        {error}
      </p>

      <div className="mt-2 border-l border-terracotta pl-5">
        <p className="text-[0.9375rem] text-bark">{strings.preview}</p>
        <p className="mt-1 text-[0.9375rem] leading-relaxed whitespace-pre-line">{message}</p>
      </div>

      <button type="submit" className={buttonClass("clay", "mt-8 w-full")}>
        <WhatsAppIcon />
        {strings.submit}
      </button>
      <p className="mt-4 text-[0.9375rem] leading-relaxed text-bark">{strings.notice}</p>
    </form>
  );
}
