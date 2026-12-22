import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { DayLine } from "@/components/sections/day-line";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { breakfasts } from "@/content/services";
import type { Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";

export function RestaurantPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <>
      <PageIntro
        title={t.home.restaurant.title}
        lead={t.home.restaurant.text}
        locale={locale}
        photo="diningTerrace"
      />

      <section aria-labelledby="hours-title" className="section-y">
        <div className="shell">
          <Reveal className="inlay pt-8 md:pt-12">
            <h2 id="hours-title" className="display-lg">
              {t.restaurant.hoursTitle}
            </h2>
          </Reveal>
          <Reveal className="mt-12 md:mt-20">
            <DayLine locale={locale} tone="dark" />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="breakfast-title" className="bg-palm text-ivory">
        <div className="shell section-y grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="breakfast-title" className="display-md">
              {t.restaurant.breakfastTitle}
            </h2>
            <p className="mt-4 max-w-[34ch] text-sand">{t.restaurant.breakfastNote}</p>
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <ul>
              {breakfasts.map((item) => (
                <li
                  key={item.en}
                  className="display-lg border-b border-sand/30 py-6 first:pt-0 md:py-8"
                >
                  {item[locale]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <div className="shell section-y grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12 md:items-end">
        <div className="md:col-span-6">
          <ImageReveal className="relative aspect-[4/5]">
            <Photo photo="poolHammocks" locale={locale} sizes="(min-width: 48rem) 50vw, 100vw" focus="50% 55%" />
          </ImageReveal>
        </div>
        <Reveal className="space-y-14 md:col-span-5 md:col-start-8">
          <section>
            <h2 className="display-lg !text-[clamp(2.25rem,3.8vw,4rem)]">{t.restaurant.seafoodTitle}</h2>
            <p className="lead mt-5 max-w-[42ch] text-bark">{t.restaurant.seafoodText}</p>
          </section>
          <section>
            <h2 className="display-md">{t.restaurant.terraceTitle}</h2>
            <p className="mt-4 max-w-[46ch] text-bark">{t.restaurant.terraceText}</p>
            <TextLink href={whatsappUrl()} newTab={t.common.newTab} className="mt-5">
              {t.restaurant.visit}
            </TextLink>
          </section>
        </Reveal>
      </div>
      <FinalCta locale={locale} />
    </>
  );
}
