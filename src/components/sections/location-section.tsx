import { Reveal } from "@/components/motion/reveal";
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
      <div className="shell grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-9">
          <h2 id="location-title" className="display-lg max-w-[14ch]">
            {t.location.homeTitle}
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:-mt-24">
          <CountryMap locale={locale} />
        </Reveal>
        <Reveal className="lg:col-span-5 lg:row-start-2 lg:self-end">
          <ContactDetails locale={locale} />
          <div className="mt-10 flex flex-wrap gap-x-9 gap-y-1">
            <TextLink href={site.google.directions} newTab={t.common.newTab}>
              {t.location.directions}
            </TextLink>
            <TextLink href={routes.location[locale]}>{t.location.more}</TextLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
