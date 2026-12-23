import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { routes, type Locale } from "@/lib/i18n";

export function Welcome({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.welcome;
  return (
    <section aria-labelledby="welcome-title" className="pt-[clamp(6rem,13vw,14rem)]">
      <Reveal className="shell">
        <h2 id="welcome-title" className="display-lg max-w-[19ch] !text-[clamp(2.75rem,7vw,8.5rem)]">
          {t.title}
        </h2>
      </Reveal>
      <div className="mt-14 grid grid-cols-12 gap-y-14 md:mt-24">
        <ImageReveal className="col-span-11 aspect-[4/5] md:col-span-7 md:aspect-[5/6]">
          <Photo photo="courtyard" locale={locale} sizes="(min-width: 48rem) 59vw, 92vw" />
        </ImageReveal>
        <div className="col-span-12 flex flex-col justify-between gap-16 md:col-span-4 md:col-start-9">
          <Reveal className="edge-r max-md:edge-l">
            <p className="lead max-w-[34ch] text-bark">{t.text}</p>
            <TextLink href={routes.about[locale]} className="mt-5">
              {t.link}
            </TextLink>
          </Reveal>
          <ImageReveal className="aspect-[4/5] w-3/5 self-end md:-mb-28 md:w-full">
            <Photo
              photo="poolUmbrella"
              locale={locale}
              focus="40% 60%"
              sizes="(min-width: 48rem) 34vw, 60vw"
            />
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
