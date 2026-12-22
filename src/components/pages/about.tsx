import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/scroll-effects";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { Photo } from "@/components/ui/photo";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;
  const [surfers, slow, personal] = t.sections;
  return (
    <>
      <PageIntro title={t.title} lead={t.lead} locale={locale} photo="courtyard" />

      <div className="shell section-y">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-12 md:items-center">
          <ImageReveal className="relative aspect-[3/4] md:col-span-5">
            <Photo photo="boardRackThatch" locale={locale} sizes="(min-width: 48rem) 42vw, 100vw" />
          </ImageReveal>
          <Reveal className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-7">
            <h2 className="display-lg">{surfers.title}</h2>
            <p className="lead mt-6 max-w-[44ch] text-bark">{surfers.text}</p>
          </Reveal>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-10 md:mt-36 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-4">
            <h2 className="display-lg">{slow.title}</h2>
            <p className="lead mt-6 max-w-[40ch] text-bark">{slow.text}</p>
          </Reveal>
          <div className="grid grid-cols-2 items-end gap-3 md:col-span-7 md:col-start-6 md:gap-5">
            <ImageReveal className="relative aspect-[3/4]">
              <Photo photo="stonePath" locale={locale} sizes="(min-width: 48rem) 29vw, 50vw" />
            </ImageReveal>
            <ImageReveal className="relative aspect-[3/4] md:mb-24" delay={0.12}>
              <Photo photo="sunLoungers" locale={locale} sizes="(min-width: 48rem) 29vw, 50vw" />
            </ImageReveal>
          </div>
        </div>
      </div>

      <section className="bg-sand">
        <div className="shell section-y grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <h2 className="display-lg">{personal.title}</h2>
            <p className="lead mt-6 max-w-[44ch] text-bark">{personal.text}</p>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <h3 className="text-bark !font-sans !text-base">{t.essentials}</h3>
            <ul className="display-md mt-3 !text-[clamp(1.5rem,2vw,2.125rem)]">
              {t.essentialsList.map((item) => (
                <li key={item} className="border-b border-driftwood/40 py-4">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="relative">
        <Parallax className="h-[max(80svh,36rem)]">
          <Photo photo="beach" locale={locale} sizes="100vw" focus="50% 40%" />
        </Parallax>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(20_34_38/0.72),rgb(20_34_38/0)_62%)]"
        />
        <Reveal className="shell absolute inset-x-0 bottom-0 pb-14 text-ivory md:pb-20">
          <h2 className="display-lg max-w-[16ch]">{t.closing}</h2>
        </Reveal>
      </section>
      <FinalCta locale={locale} />
    </>
  );
}
