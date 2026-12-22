"use client";

import { X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { buttonClass, type ButtonVariant } from "@/components/ui/button";
import type { Locale } from "@/lib/i18n";
import { ReservationForm, type ReservationStrings, type RoomOption } from "./reservation-form";

const ReservationContext = createContext<(room?: string) => void>(() => {});

type Props = {
  children: ReactNode;
  strings: ReservationStrings;
  rooms: RoomOption[];
  locale: Locale;
};

export function ReservationProvider({ children, strings, rooms, locale }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [request, setRequest] = useState({ room: "", count: 0 });

  const open = useCallback((room = "") => {
    // A new key resets the room only when the visitor asks for a specific one.
    if (room) setRequest((prev) => ({ room, count: prev.count + 1 }));
    dialog.current?.showModal();
  }, []);
  const value = useMemo(() => open, [open]);

  return (
    <ReservationContext value={value}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="reservation-title"
        className="sheet sheet-side fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-xl overflow-y-auto overscroll-contain bg-ivory text-ink"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="min-h-full px-5 pt-5 pb-10 sm:px-12 sm:pt-8 sm:pb-14">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={strings.close}
              className="-mr-3 grid size-12 place-items-center transition-colors hover:text-clay"
            >
              <X size={24} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <h2 id="reservation-title" className="display-lg mt-4 !text-[clamp(2.5rem,6vw,3.75rem)]">
            {strings.title}
          </h2>
          <p className="mt-4 mb-8 max-w-[42ch] text-bark">{strings.intro}</p>
          <ReservationForm
            key={request.count}
            strings={strings}
            rooms={rooms}
            locale={locale}
            initialRoom={request.room}
          />
        </div>
      </dialog>
    </ReservationContext>
  );
}

type ButtonProps = {
  children: ReactNode;
  room?: string;
  variant?: ButtonVariant;
  className?: string;
  /** Skip the button styles, for quiet inline triggers. */
  bare?: boolean;
};

export function ReserveButton({ children, room, variant = "clay", className = "", bare }: ButtonProps) {
  const open = useContext(ReservationContext);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => open(room)}
      className={bare ? className : buttonClass(variant, className)}
    >
      {children}
    </button>
  );
}
