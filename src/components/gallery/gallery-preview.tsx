"use client";

import { useState } from "react";
import { GalleryButton } from "./gallery-button";
import { Lightbox } from "./lightbox";
import type { GalleryItem, GalleryStrings } from "./types";

/** Six photographs in a fixed composition for the homepage. */
export function GalleryPreview({ items, strings }: { items: GalleryItem[]; strings: GalleryStrings }) {
  const [open, setOpen] = useState<number | null>(null);
  const tile = (i: number, aspect: string, sizes: string) => (
    <GalleryButton
      item={items[i]}
      enlarge={strings.enlarge}
      aspect={aspect}
      sizes={sizes}
      onOpen={() => setOpen(i)}
    />
  );
  return (
    <>
      <div className="mt-12 grid grid-cols-1 gap-3 md:mt-20 md:gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-1 content-start gap-3 md:gap-5 lg:col-span-7">
          {tile(0, "aspect-[3/2]", "(min-width: 64rem) 58vw, 100vw")}
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            {tile(1, "aspect-[3/4]", "(min-width: 64rem) 29vw, 50vw")}
            {tile(2, "aspect-[3/4]", "(min-width: 64rem) 29vw, 50vw")}
          </div>
        </div>
        <div className="flex flex-col gap-3 md:gap-5 lg:col-span-5">
          {tile(3, "aspect-[3/4]", "(min-width: 64rem) 41vw, 100vw")}
          {tile(4, "aspect-[2/1] lg:aspect-auto lg:grow", "(min-width: 64rem) 41vw, 100vw")}
        </div>
      </div>
      {open !== null && (
        <Lightbox items={items} start={open} strings={strings} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
