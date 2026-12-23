"use client";

import { useState } from "react";
import { GalleryButton } from "./gallery-button";
import { Lightbox } from "./lightbox";
import type { GalleryItem, GalleryStrings } from "./types";

type Props = {
  items: GalleryItem[];
  strings: GalleryStrings;
  /** How many photographs go in each row. */
  rhythm: number[];
  /** Lets every row run the full width. Otherwise tall rows are held to the height of the screen. */
  bleed?: boolean;
  eager?: boolean;
};

const ratio = (item: GalleryItem) => item.src.width / item.src.height;

/**
 * Photographs in rows of equal height, each in its own proportions, so nothing
 * is cropped. On phones a row of three becomes one wide picture and a pair.
 */
export function PhotoRows({ items, strings, rhythm, bleed, eager }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const rows = rhythm
    .map((count, i) => {
      const start = rhythm.slice(0, i).reduce((sum, n) => sum + n, 0);
      return items.slice(start, start + count).map((item, j) => ({ item, index: start + j }));
    })
    .filter((row) => row.length > 0);

  return (
    <>
      <ul className="space-y-3 md:space-y-6">
        {rows.map((row, r) => {
          const total = row.reduce((sum, { item }) => sum + ratio(item), 0);
          return (
            <li
              key={row[0].item.id}
              className={`${bleed ? "" : "md:max-w-(--row)"} ${r % 4 === 2 ? "md:ml-auto" : ""}`}
              style={{ "--row": `calc(100% * ${Math.min(1, total / 2.2)})` } as never}
            >
              <ul className="flex flex-wrap gap-3 md:flex-nowrap md:gap-6">
                {row.map(({ item, index }, j) => {
                  const alone = row.length === 3 && j === 0;
                  const share = Math.round((ratio(item) / total) * Math.min(1, total / 2.2) * 100);
                  return (
                    <li
                      key={item.id}
                      className={`min-w-0 ${alone ? "max-md:!basis-full" : ""}`}
                      style={{ flex: `${ratio(item)} 1 0%` }}
                    >
                      <GalleryButton
                        item={item}
                        enlarge={strings.enlarge}
                        sizes={`(min-width: 48rem) ${share}vw, ${alone || row.length === 1 ? 100 : 50}vw`}
                        eager={eager && index < 2}
                        onOpen={() => setOpen(index)}
                      />
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
      {open !== null && (
        <Lightbox items={items} start={open} strings={strings} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
