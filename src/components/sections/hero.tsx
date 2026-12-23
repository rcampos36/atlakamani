import { getImageProps } from "next/image";
import { TextLink } from "@/components/ui/text-link";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import { getDictionary } from "@/content/dictionary";
import { heroPhoto } from "@/content/images";
import { site } from "@/content/site";
import { routes, type Locale } from "@/lib/i18n";

const DESKTOP = "(min-width: 48rem)";
const MOBILE = "(max-width: 47.99rem)";
/* Sized for the crop, not the screen: upright tablets show a slice of a much wider image. */
const WIDE_SIZES = "(max-aspect-ratio: 1/1) 240vw, (max-aspect-ratio: 3/2) 135vw, 112vw";
/* Two image pixels per point is as sharp as a phone can show; asking for three only adds weight. */
const TALL_SIZES = "80vw";

/** Art-directed: the whole bay on wide screens, a portrait cut of the same photo on phones. */
function HeroPicture({ locale }: { locale: Locale }) {
  const common = { alt: heroPhoto.alt[locale], quality: 75, fill: true } as const;
  const { props: wide } = getImageProps({ ...common, src: heroPhoto.wide, sizes: WIDE_SIZES });
  const { props: tall } = getImageProps({ ...common, src: heroPhoto.tall, sizes: TALL_SIZES });
  return (
    <>
      <link
        rel="preload"
        as="image"
        imageSrcSet={wide.srcSet}
        imageSizes={WIDE_SIZES}
        media={DESKTOP}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        imageSrcSet={tall.srcSet}
        imageSizes={TALL_SIZES}
        media={MOBILE}
        fetchPriority="high"
      />
      <picture className="absolute inset-0">
        <source media={DESKTOP} srcSet={wide.srcSet} sizes={WIDE_SIZES} />
        <source media={MOBILE} srcSet={tall.srcSet} sizes={TALL_SIZES} />
        <img
          src={wide.src}
          alt={`${heroPhoto.alt[locale]}. ${getDictionary(locale).common.place}`}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="enter-image absolute inset-0 h-full w-full object-cover object-[30%_0%] md:object-[24%_0%]"
        />
      </picture>
    </>
  );
}

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-ocean text-ivory">
      <HeroPicture locale={locale} />
      {site.heroVideo && (
        <video
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          src={site.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
        />
      )}
      {/* Dark behind the header and the text; the hills and the surfers stay in daylight.
          On phones the lower shade belongs to the text block, so it fits any screen height. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(20_41_47/0.74),rgb(20_41_47/0.64)_3.75rem,rgb(20_41_47/0.12)_10rem,rgb(20_41_47/0)_14rem)] md:bg-[linear-gradient(to_bottom,rgb(20_41_47/0.76),rgb(20_41_47/0.68)_5rem,rgb(20_41_47/0.14)_14rem,rgb(20_41_47/0.04)_36%,rgb(20_41_47/0.6)_62%,rgb(20_41_47/0.84))]"
      />

      <div className="shell relative flex grow flex-col justify-end pt-26 pb-7 md:pt-32 md:pb-14">
        <div className="relative isolate max-md:before:absolute max-md:before:-inset-x-16 max-md:before:-top-16 max-md:before:-bottom-7 max-md:before:-z-10 max-md:before:bg-[linear-gradient(to_bottom,rgb(20_41_47/0),rgb(20_41_47/0.58)_4.5rem,rgb(20_41_47/0.7)_50%,rgb(20_41_47/0.88))] max-md:before:content-['']">
          <h1 className="enter display-xl max-w-[11ch] md:max-w-[21ch]">{t.home.hero.title}</h1>
          <div
            className="enter mt-4 flex flex-col gap-5 md:mt-10 md:gap-8 lg:flex-row lg:items-end lg:justify-between"
            style={{ "--delay": "180ms" } as never}
          >
            <div className="max-w-[44ch]">
              <p className="lead">{t.home.hero.text}</p>
              <p className="mt-1 text-sand md:mt-3 max-md:[@media(max-height:42rem)]:hidden">{t.common.place}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1 md:gap-x-9 md:gap-y-3">
              <ReserveButton variant="ivory" className="max-md:!px-5">{t.home.hero.primary}</ReserveButton>
              <TextLink href={routes.about[locale]}>{t.home.hero.secondary}</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
