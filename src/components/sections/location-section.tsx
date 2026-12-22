import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { routes, type Locale } from "@/lib/i18n";
import { ContactDetails } from "./contact-details";
import { CountryMap } from "./country-map";

export function LocationSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section aria-labelledby="location-title" className="section-y bg-sand">
      <div className="shell grid grid-cols-1 items-center gap-x-10 gap-y-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <CountryMap locale={locale} />
        </Reveal>
        <Reveal className="lg:col-span-5 lg:col-start-8">
          <h2 id="location-title" className="display-lg !text-[clamp(2.625rem,4.4vw,5rem)]">
            {t.location.homeTitle}
          </h2>
          <div className="mt-10">
            <ContactDetails locale={locale} />
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href={site.google.directions} variant="outline" newTab={t.common.newTab}>
              {t.location.directions}
            </ButtonLink>
            <TextLink href={routes.location[locale]}>{t.location.more}</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
