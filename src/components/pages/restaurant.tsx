import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { DayLine } from "@/components/sections/day-line";
import { FinalCta } from "@/components/sections/final-cta";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { breakfasts } from "@/content/services";
import type { Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";

/** Each breakfast starts a little further in, like plates set along a table. */
const indents = ["", "md:ml-[14vw]", "md:ml-[5vw]"];

export function RestaurantPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <div className="bg-palm text-ivory">
        <section className="grid grid-cols-1 lg:grid-cols-12">
          <div className="relative h-[60svh] min-h-80 md:h-[72svh] overflow-hidden lg:col-span-6 lg:h-[max(100svh,46rem)]">
            <Photo
              photo="diningTerrace"
              locale={locale}
              preload
              sizes="(min-width: 64rem) 52vw, 85vw"
              className="enter-image"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(30_36_28/0.78),rgb(30_36_28/0)_32%)]"
            />
          </div>
          <div className="edge-r max-lg:edge-l pt-12 lg:col-span-6 lg:self-end lg:pt-36 lg:pb-14 lg:pl-[5vw]">
            <h1 className="enter display-xl sm:!text-[clamp(3.5rem,6.6vw,8.5rem)]">
              {t.home.restaurant.title}
            </h1>
            <p className="enter lead mt-8 max-w-[36ch] text-sand">{t.home.restaurant.text}</p>
          </div>
        </section>
        <section aria-labelledby="hours-title" className="shell pt-20 pb-20 lg:pt-32 lg:pb-24">
          <h2 id="hours-title" className="sr-only">
            {t.restaurant.hoursTitle}
          </h2>
          <Reveal>
            <DayLine locale={locale} tone="light" />
          </Reveal>
        </section>
      </div>

      <section aria-labelledby="breakfast-title" className="shell section-y">
        <Reveal className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <h2 id="breakfast-title" className="display-md">
            {t.restaurant.breakfastTitle}
          </h2>
          <p className="text-bark">{t.restaurant.breakfastNote}</p>
        </Reveal>
        <ul className="mt-10 space-y-3 md:mt-16 md:space-y-1">
          {breakfasts.map((item, i) => (
            <li key={item.en} className={indents[i]}>
              <Reveal delay={i * 0.12}>
                <span className="display-xl block text-clay">{item[locale]}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-12 gap-y-12 pb-[clamp(5rem,13vw,14rem)]">
        <ImageReveal className="col-span-11 col-start-2 aspect-[4/5] md:col-span-7 md:col-start-6 md:row-start-1 md:aspect-[1/1]">
          <Photo
            photo="poolHammocks"
            locale={locale}
            focus="50% 70%"
            sizes="(min-width: 48rem) 59vw, 75vw"
          />
        </ImageReveal>
        <Reveal className="edge-l max-md:edge-r col-span-12 space-y-14 md:col-span-4 md:row-start-1 md:self-end">
          <div>
            <h2 className="display-lg">{t.restaurant.seafoodTitle}</h2>
            <p className="lead mt-5 max-w-[34ch] text-bark">{t.restaurant.seafoodText}</p>
          </div>
          <div>
            <h2 className="display-md">{t.restaurant.terraceTitle}</h2>
            <p className="mt-3 max-w-[38ch] text-bark">{t.restaurant.terraceText}</p>
            <TextLink href={whatsappUrl()} newTab={t.common.newTab} className="mt-4">
              {t.restaurant.visit}
            </TextLink>
          </div>
        </Reveal>
      </section>
      <FinalCta locale={locale} ending="photo" photo="courtyard" focus="50% 36%" />
    </>
  );
}
