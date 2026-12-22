import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { experienceRows, services } from "@/content/services";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  rows?: typeof experienceRows;
  headingLevel?: "h3" | "h2";
};

/** Photographs and pairs of services, alternating sides and widths. */
export function Experiences({ locale, rows = experienceRows, headingLevel: Heading = "h3" }: Props) {
  return (
    <div className="mt-14 space-y-20 md:mt-24 md:space-y-32 lg:space-y-40">
      {rows.map((row, i) => {
        const flipped = i % 2 === 1;
        return (
          <div key={row.photo} className="group grid grid-cols-1 items-end gap-x-10 gap-y-8 md:grid-cols-12">
            <ImageReveal
              className={`relative ${
                flipped
                  ? "aspect-[4/3] md:order-2 md:col-span-7 md:col-start-6"
                  : "aspect-[4/5] md:col-span-5"
              }`}
            >
              <Photo
                photo={row.photo}
                locale={locale}
                sizes="(min-width: 48rem) 55vw, 100vw"
                className="transition-transform duration-[1600ms] ease-tide group-hover:scale-[1.035]"
              />
            </ImageReveal>
            <Reveal
              className={flipped ? "md:order-1 md:col-span-4" : "md:col-span-5 md:col-start-7 lg:col-start-7"}
            >
              <ul>
                {row.services.map((id) => {
                  const service = services[id];
                  return (
                    <li key={id} className="border-t border-driftwood/35 py-7 last:pb-0">
                      <Heading className="display-md">{service.name[locale]}</Heading>
                      <p className="mt-3 max-w-[42ch] text-bark">{service.description[locale]}</p>
                      {service.price && (
                        <p className="mt-3 font-medium text-clay">{service.price[locale]}</p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}
