import { ExpandOnScroll } from "@/components/motion/scroll-effects";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { getDictionary } from "@/content/dictionary";
import { services } from "@/content/services";
import { routes, type Locale } from "@/lib/i18n";

export function SurfFeature({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.surf;
  return (
    <section aria-labelledby="surf-title" className="text-ivory">
      <ExpandOnScroll>
        <div className="relative flex min-h-[max(100svh,44rem)] items-end overflow-hidden bg-ink">
          <Photo photo="boardRackClose" locale={locale} sizes="(min-width: 48rem) 100vw, 165vw" />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_34_38/0.92),rgb(20_34_38/0.55)_38%,rgb(20_34_38/0.05)_72%)]"
          />
          <Reveal className="shell relative grid grid-cols-1 gap-x-10 gap-y-8 pt-40 pb-14 md:pb-20 lg:grid-cols-12 lg:items-end">
            <h2 id="surf-title" className="display-xl !text-[clamp(3rem,7.4vw,8.5rem)] lg:col-span-8">
              {t.title}
            </h2>
            <div className="lg:col-span-4">
              <p className="lead max-w-[38ch]">{t.text}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                <ButtonLink href={routes.surf[locale]} variant="ivory">
                  {t.link}
                </ButtonLink>
                <p>{services.boards.price?.[locale]}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </ExpandOnScroll>
    </section>
  );
}
