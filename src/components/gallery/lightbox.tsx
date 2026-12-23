"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem, GalleryStrings } from "./types";

type Props = { items: GalleryItem[]; start: number; strings: GalleryStrings; onClose: () => void };

/**
 * Fullscreen viewer. The slides are a native horizontal scroller with snap
 * points, so swiping and trackpads behave as the device expects.
 */
export function Lightbox({ items, start, strings, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(start);

  useEffect(() => {
    const element = dialog.current;
    if (!element?.open) element?.showModal();
    track.current?.scrollTo({ left: start * track.current.clientWidth, behavior: "instant" });
  }, [start]);

  const go = (step: number) => {
    const list = track.current;
    if (!list) return;
    const current = Math.round(list.scrollLeft / list.clientWidth);
    const next = (current + step + items.length) % items.length;
    const wraps = Math.abs(next - current) > 1;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: next * list.clientWidth, behavior: wraps || reduced ? "instant" : "smooth" });
  };

  const control =
    "grid size-12 place-items-center text-ivory transition-colors duration-300 hover:bg-ivory hover:text-ink active:bg-ivory active:text-ink";

  return (
    <dialog
      ref={dialog}
      aria-label={strings.viewer}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1);
        else if (event.key === "ArrowLeft") go(-1);
        else return;
        event.preventDefault();
      }}
      className="sheet fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-[#14292f] text-ivory"
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between py-2 pr-[max(0.5rem,var(--notch))] pl-[var(--edge)]">
          <p className="tabular-nums" aria-live="polite">
            <span className="sr-only">{items[index]?.caption}, </span>
            {index + 1} {strings.of} {items.length}
          </p>
          <button
            type="button"
            className={control}
            aria-label={strings.close}
            onClick={() => dialog.current?.close()}
          >
            <X size={26} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <ul
          ref={track}
          onScroll={(event) => {
            const { scrollLeft, clientWidth } = event.currentTarget;
            setIndex(Math.min(items.length - 1, Math.max(0, Math.round(scrollLeft / clientWidth))));
          }}
          className="flex min-h-0 grow snap-x snap-mandatory overflow-x-auto overscroll-contain [scrollbar-width:none]"
        >
          {items.map((item, i) => (
            <li
              key={item.id}
              aria-hidden={i !== index}
              className="relative h-full w-full shrink-0 snap-center snap-always"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="100vw"
                quality={82}
                loading={Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                className="object-contain sm:px-16"
              />
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center justify-between gap-4 pt-2 pr-[max(0.5rem,var(--notch))] pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[var(--edge)]">
          <p>{items[index]?.caption}</p>
          <div className="flex">
            <button type="button" className={control} aria-label={strings.previous} onClick={() => go(-1)}>
              <ChevronLeft size={26} strokeWidth={1.5} aria-hidden />
            </button>
            <button type="button" className={control} aria-label={strings.next} onClick={() => go(1)}>
              <ChevronRight size={26} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
