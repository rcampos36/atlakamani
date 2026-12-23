import { ExpandOnScroll } from "@/components/motion/scroll-effects";
import { Reveal } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { services } from "@/content/services";
import { routes, type Locale } from "@/lib/i18n";

export function SurfFeature({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.surf;
  return (
    <section aria-labelledby="surf-title" className="mt-[clamp(5rem,13vw,14rem)] text-ivory">
      <ExpandOnScroll>
        <div className="relative flex min-h-[max(92svh,34rem)] md:min-h-[max(112svh,46rem)] items-end overflow-hidden bg-ink">
          <Photo photo="boardRackClose" locale={locale} sizes="(min-width: 48rem) 100vw, 125vw" />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(30_24_18/0.9),rgb(30_24_18/0.68)_56%,rgb(30_24_18/0)_92%)] md:bg-[linear-gradient(to_top,rgb(30_24_18/0.9),rgb(30_24_18/0.62)_46%,rgb(30_24_18/0)_80%)]"
          />
          <Reveal className="shell relative pt-48 pb-14 md:pb-24">
            <h2 id="surf-title" className="display-xl max-w-[12ch]">
              {t.title}
            </h2>
            <div className="mt-8 flex flex-col items-start gap-x-14 gap-y-4 md:mt-12 md:flex-row md:items-baseline">
              <p className="lead">
                {t.text} {services.boards.price?.[locale]}.
              </p>
              <TextLink href={routes.surf[locale]}>{t.link}</TextLink>
            </div>
          </Reveal>
        </div>
      </ExpandOnScroll>
    </section>
  );
}
