import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { FinalCta } from "@/components/sections/final-cta";
import { Photo } from "@/components/ui/photo";
import { getDictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;
  const [surfers, slow, personal] = t.sections;
  return (
    <>
      <section className="relative flex min-h-[max(100svh,32rem)] md:min-h-[max(100svh,40rem)] items-end overflow-hidden bg-ink text-ivory">
        <Photo
          photo="courtyard"
          locale={locale}
          focus="50% 34%"
          preload
          sizes="(min-width: 48rem) 100vw, 115vw"
          className="enter-image"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(22_26_24/0.72),rgb(22_26_24/0.6)_5rem,rgb(22_26_24/0)_28%,rgb(22_26_24/0)_42%,rgb(22_26_24/0.82))]"
        />
        <h1 className="enter shell display-xl relative pt-40 pb-12 md:pb-20">
          <span className="block max-w-[13ch]">{t.title}</span>
        </h1>
      </section>

      <Reveal className="shell section-y">
        <p className="font-display text-[clamp(1.875rem,3.7vw,4.25rem)] leading-[1.12] tracking-[-0.02em] text-pretty lg:ml-[16.6%] lg:max-w-[27ch]">
          {t.lead}
        </p>
      </Reveal>

      <section className="grid grid-cols-12 gap-y-10">
        <ImageReveal className="col-span-11 col-start-2 aspect-[4/5] md:col-span-7 md:col-start-6 md:row-start-1 md:aspect-[6/7]">
          <Photo photo="boardRackThatch" locale={locale} sizes="(min-width: 48rem) 59vw, 75vw" />
        </ImageReveal>
        <Reveal className="edge-l col-span-12 max-md:edge-r md:col-span-4 md:row-start-1 md:self-end md:pb-6">
          <h2 className="display-lg">{surfers.title}</h2>
          <p className="lead mt-6 max-w-[34ch] text-bark">{surfers.text}</p>
        </Reveal>
      </section>

      <section className="mt-[clamp(5rem,13vw,14rem)] grid grid-cols-12 gap-y-10">
        <ImageReveal className="col-span-7 aspect-[3/4] md:col-span-4">
          <Photo photo="stonePath" locale={locale} sizes="(min-width: 48rem) 34vw, 60vw" />
        </ImageReveal>
        <ImageReveal className="col-span-5 mt-20 ml-3 aspect-[2/3] md:col-span-3 md:mt-40 md:ml-6" delay={0.15}>
          <Photo photo="sunLoungers" locale={locale} sizes="(min-width: 48rem) 25vw, 42vw" />
        </ImageReveal>
        <Reveal className="edge-r col-span-12 max-md:edge-l md:col-span-4 md:col-start-9 md:pt-10">
          <h2 className="display-lg">{slow.title}</h2>
          <p className="lead mt-6 max-w-[34ch] text-bark">{slow.text}</p>
        </Reveal>
      </section>

      <Reveal className="shell section-y">
        <div className="lg:ml-[33.3%]">
          <h2 className="display-lg">{personal.title}</h2>
          <p className="lead mt-6 max-w-[40ch] text-bark">{personal.text}</p>
        </div>
      </Reveal>

      <FinalCta locale={locale} ending="photo" photo="beach" focus="50% 34%" title={t.closing} />
    </>
  );
}
