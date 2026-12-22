import type { ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import type { PhotoKey } from "@/content/images";
import type { Locale } from "@/lib/i18n";

type Props = {
  title: string;
  lead: string;
  locale: Locale;
  photo?: PhotoKey;
  focus?: string;
  /** side: tall photo on the right. wide: landscape photo below. none: text only. */
  layout?: "side" | "wide" | "none";
  children?: ReactNode;
};

/** Opening of every interior page. Animated with CSS so it paints without JS. */
export function PageIntro({ title, lead, locale, photo, focus, layout = "side", children }: Props) {
  if (layout === "side" && photo)
    return (
      <section className="lg:grid lg:grid-cols-12">
        <div className="shell flex flex-col justify-end pt-32 pb-12 lg:col-span-7 lg:min-h-[max(44rem,92svh)] lg:max-w-none lg:pt-40 lg:pr-10 lg:pb-20 2xl:pl-[max(4rem,calc((100vw-110rem)/2+4rem))]">
          <h1 className="enter display-xl max-w-[11ch] !text-[clamp(3rem,7.2vw,8.5rem)]">{title}</h1>
          <p
            className="enter lead mt-8 max-w-[44ch] text-bark"
            style={{ "--delay": "140ms" } as never}
          >
            {lead}
          </p>
          {children}
        </div>
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[4/3] lg:col-span-5 lg:mt-26 lg:aspect-auto">
          <Photo
            photo={photo}
            locale={locale}
            focus={focus}
            preload
            sizes="(min-width: 64rem) 42vw, 100vw"
            className="enter-image"
          />
        </div>
      </section>
    );
  return (
    <section className="pt-32 md:pt-44">
      <div className="shell grid grid-cols-1 gap-x-10 gap-y-7 pb-12 md:pb-16 lg:grid-cols-12 lg:items-end">
        <h1 className="enter display-xl !text-[clamp(3rem,7.2vw,8.5rem)] lg:col-span-8">{title}</h1>
        <p
          className="enter lead max-w-[44ch] text-bark lg:col-span-4"
          style={{ "--delay": "140ms" } as never}
        >
          {lead}
        </p>
      </div>
      {layout === "wide" && photo && (
        <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/2] lg:aspect-[9/4]">
          <Photo
            photo={photo}
            locale={locale}
            focus={focus}
            preload
            sizes="(min-width: 40rem) 100vw, 190vw"
            className="enter-image"
          />
        </div>
      )}
    </section>
  );
}
