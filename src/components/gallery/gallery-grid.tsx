"use client";

import { useState } from "react";
import { galleryCategories, type GalleryCategory } from "@/content/images";
import { GalleryButton } from "./gallery-button";
import { Lightbox } from "./lightbox";
import type { GalleryItem, GalleryStrings } from "./types";

/** The full masonry gallery with category filters. */
export function GalleryGrid({ items, strings }: { items: GalleryItem[]; strings: GalleryStrings }) {
  const [filter, setFilter] = useState<GalleryCategory | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const shown = filter ? items.filter((item) => item.category === filter) : items;

  return (
    <>
      <div
        role="group"
        aria-label={strings.filterLabel}
        className="inlay flex flex-wrap gap-x-7 pt-5"
      >
        {[null, ...galleryCategories].map((category) => (
          <button
            key={category ?? "all"}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className="min-h-11 min-w-7 text-left text-bark decoration-1 underline-offset-8 transition-colors hover:text-ink aria-pressed:font-medium aria-pressed:text-ink aria-pressed:underline"
          >
            {category ? strings.categories[category] : strings.all}
          </button>
        ))}
      </div>
      <ul className="mt-8 columns-2 gap-3 md:gap-5 lg:columns-3 3xl:columns-4">
        {shown.map((item, i) => (
          <li key={item.id} className="mb-3 break-inside-avoid md:mb-5">
            <GalleryButton
              item={item}
              enlarge={strings.enlarge}
              sizes="(min-width: 112rem) 25vw, (min-width: 64rem) 33vw, 50vw"
              // The tops of the two phone columns, visible as soon as the page opens.
              eager={i === 0 || i === Math.ceil(shown.length / 2)}
              onOpen={() => setOpen(i)}
            />
          </li>
        ))}
      </ul>
      {open !== null && (
        <Lightbox items={shown} start={open} strings={strings} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
