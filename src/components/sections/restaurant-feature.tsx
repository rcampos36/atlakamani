import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { formatHour, meals } from "@/content/services";
import { routes, type Locale } from "@/lib/i18n";

export function RestaurantFeature({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section
      aria-labelledby="restaurant-title"
      className="grid grid-cols-1 bg-palm text-ivory lg:grid-cols-12"
    >
      {/* Hangs past the green ground, into the section below. */}
      <ImageReveal className="relative z-10 mr-[var(--edge)] aspect-[4/5] lg:col-span-6 lg:-mb-44 lg:mr-0 lg:aspect-auto lg:min-h-[max(118svh,58rem)]">
        <Photo photo="diningTerrace" locale={locale} sizes="(min-width: 64rem) 62vw, 95vw" />
      </ImageReveal>
      <Reveal className="edge-r max-lg:edge-l py-16 lg:col-span-5 lg:col-start-8 lg:py-[clamp(7rem,11vw,12rem)]">
        <h2 id="restaurant-title" className="display-lg max-w-[11ch]">
          {t.home.restaurant.title}
        </h2>
        <p className="lead mt-8 max-w-[36ch] text-sand">{t.home.restaurant.text}</p>
        <dl className="mt-14 max-w-[27rem] space-y-4 lg:mt-20">
          {meals.map((meal) => (
            <div key={meal.id} className="flex flex-wrap items-baseline justify-between gap-x-6">
              <dt className="display-md">{meal.name[locale]}</dt>
              <dd className="tabular-nums">
                <time>{formatHour(meal.from, locale)}</time> – <time>{formatHour(meal.to, locale)}</time>
              </dd>
            </div>
          ))}
        </dl>
        <TextLink href={routes.restaurant[locale]} className="mt-12">
          {t.home.restaurant.link}
        </TextLink>
      </Reveal>
    </section>
  );
}
