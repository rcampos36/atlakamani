import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { Photo } from "@/components/ui/photo";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { routes, type Locale } from "@/lib/i18n";

export function Welcome({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).home.welcome;
  return (
    <section aria-labelledby="welcome-title" className="lg:grid lg:grid-cols-12">
      <ImageReveal className="relative aspect-[4/5] lg:col-span-6 lg:aspect-auto lg:min-h-[max(56rem,100svh)]">
        <Photo photo="courtyard" locale={locale} sizes="(min-width: 64rem) 50vw, 100vw" />
      </ImageReveal>
      <div className="shell flex flex-col justify-between gap-16 py-16 md:py-24 lg:col-span-6 lg:py-32 lg:pr-16 lg:pl-[clamp(3rem,7vw,8rem)]">
        <Reveal>
          <h2 id="welcome-title" className="display-lg max-w-[13ch] !text-[clamp(2.625rem,4.6vw,5.25rem)]">
            {t.title}
          </h2>
          <div className="lead mt-8 max-w-[46ch] space-y-5 text-bark">
            {t.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <TextLink href={routes.about[locale]} className="mt-6">
            {t.link}
          </TextLink>
        </Reveal>
        <ImageReveal className="relative aspect-[5/4] w-4/5 self-end lg:w-[62%]">
          <Photo photo="poolUmbrella" locale={locale} sizes="(min-width: 64rem) 30vw, 80vw" />
        </ImageReveal>
      </div>
    </section>
  );
}
