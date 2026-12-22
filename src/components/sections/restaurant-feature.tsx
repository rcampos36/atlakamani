import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/scroll-effects";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { breakfasts } from "@/content/services";
import { routes, type Locale } from "@/lib/i18n";
import { DayLine } from "./day-line";

export function RestaurantFeature({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section aria-labelledby="restaurant-title" className="bg-palm text-ivory">
      <div className="shell section-y">
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-12">
          <Reveal className="flex flex-col lg:col-span-6">
            <h2 id="restaurant-title" className="display-lg max-w-[12ch]">
              {t.home.restaurant.title}
            </h2>
            <p className="lead mt-8 max-w-[42ch] text-sand">{t.home.restaurant.text}</p>
            <div className="mt-auto pt-14">
              <h3 className="text-sand !font-sans !text-base">{t.restaurant.breakfastNote}</h3>
              <ul className="display-md mt-4 space-y-1.5">
                {breakfasts.map((item) => (
                  <li key={item.en}>{item[locale]}</li>
                ))}
              </ul>
              <TextLink href={routes.restaurant[locale]} className="mt-8">
                {t.home.restaurant.link}
              </TextLink>
            </div>
          </Reveal>
          <Parallax className="aspect-[4/5] max-lg:-mx-5 md:max-lg:mx-0 lg:col-span-5 lg:col-start-8 lg:aspect-[3/4]">
            <Photo photo="diningTerrace" locale={locale} sizes="(min-width: 64rem) 42vw, 100vw" />
          </Parallax>
        </div>
        <Reveal className="mt-16 md:mt-24">
          <DayLine locale={locale} tone="light" />
        </Reveal>
      </div>
    </section>
  );
}
