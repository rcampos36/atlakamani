"use client";

import { useState } from "react";
import { galleryCategories, type GalleryCategory } from "@/content/images";
import { PhotoRows } from "./photo-rows";
import type { GalleryItem, GalleryStrings } from "./types";

/** The rhythm of the full gallery: single pictures, pairs and threes. */
const FULL = [1, 3, 2, 3, 2, 3];
const rhythmFor = (count: number) => (count <= 3 ? [count] : [1, count - 1]);

export function GalleryGrid({ items, strings }: { items: GalleryItem[]; strings: GalleryStrings }) {
  const [filter, setFilter] = useState<GalleryCategory | null>(null);
  const shown = filter ? items.filter((item) => item.category === filter) : items;
  return (
    <>
      <div role="group" aria-label={strings.filterLabel} data-strip
        className="-mx-[var(--edge)] flex snap-x gap-x-7 overflow-x-auto overscroll-x-contain scroll-px-[var(--edge)] px-[var(--edge)] [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {[null, ...galleryCategories].map((category) => (
          <button
            key={category ?? "all"}
            type="button"
            aria-pressed={filter === category}
            onClick={(event) => {
              setFilter(category);
              event.currentTarget.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
            }}
            className="min-h-12 min-w-11 shrink-0 text-left whitespace-nowrap focus-visible:-outline-offset-2 active:text-ink md:min-h-11 text-bark decoration-1 underline-offset-8 transition-colors hover:text-ink aria-pressed:text-ink aria-pressed:underline"
          >
            {category ? strings.categories[category] : strings.all}
          </button>
        ))}
      </div>
      <div className="mt-8 md:mt-12">
        <PhotoRows
          key={filter ?? "all"}
          items={shown}
          strings={strings}
          rhythm={filter ? rhythmFor(shown.length) : FULL}
          eager
        />
      </div>
    </>
  );
}
