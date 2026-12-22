import Image from "next/image";
import type { GalleryItem } from "./types";

type Props = {
  item: GalleryItem;
  enlarge: string;
  sizes: string;
  onOpen: () => void;
  /** Aspect class crops the photo; without it the photo keeps its own shape. */
  aspect?: string;
  /** For the photo visible when the page opens. */
  eager?: boolean;
};

export function GalleryButton({ item, enlarge, sizes, onOpen, aspect, eager }: Props) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={`group relative block w-full overflow-hidden bg-sand focus-visible:outline-offset-2 ${aspect ?? ""}`}
    >
      <Image
        src={item.src}
        alt={`${enlarge}: ${item.alt}`}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        placeholder="blur"
        className={`w-full transition-transform duration-[1400ms] ease-tide group-hover:scale-[1.035] ${
          aspect ? "absolute inset-0 h-full object-cover" : "h-auto"
        }`}
        style={aspect ? { objectPosition: item.focus } : undefined}
      />
    </button>
  );
}
