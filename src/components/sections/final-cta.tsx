import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/scroll-effects";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { getDictionary } from "@/content/dictionary";
import type { PhotoKey } from "@/content/images";
import type { Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";

type Props = {
  locale: Locale;
  /**
   * sunset: the evening photo dissolves into the ocean blue of the footer.
   * photo: one photograph across the whole page. quiet: type on sand.
   */
  ending?: "sunset" | "photo" | "quiet";
  photo?: PhotoKey;
  focus?: string;
  title?: string;
};

export function FinalCta({ locale, ending = "sunset", photo = "courtyard", focus, title }: Props) {
  const t = getDictionary(locale);
  const content = (heading: ReactNode) => (
    <Reveal className="relative">
      {heading}
      <p className="lead mt-7 max-w-[38ch]">{t.final.text}</p>
      <div className="mt-9 flex flex-wrap items-center gap-x-9 gap-y-3">
        <ButtonLink
          href={whatsappUrl(`${t.reservation.message.greeting}\n\n${t.reservation.message.closing}`)}
          variant={ending === "quiet" ? "clay" : "ivory"}
          newTab={t.common.newTab}
        >
          {t.final.whatsapp}
        </ButtonLink>
        <ReserveButton bare className="text-link">
          {t.final.dates}
        </ReserveButton>
      </div>
    </Reveal>
  );
  const heading = (className: string) => (
    <h2 id="final-title" className={`display-xl ${className}`}>
      {title ?? t.final.title}
    </h2>
  );

  if (ending === "quiet")
    return (
      <section data-reserve-end aria-labelledby="final-title" className="section-y bg-sand">
        <div className="shell">{content(heading("max-w-[10ch]"))}</div>
      </section>
    );

  if (ending === "photo")
    return (
      <section
        data-reserve-end
        aria-labelledby="final-title"
        className="relative flex min-h-[max(92svh,36rem)] md:min-h-[max(100svh,44rem)] items-end bg-ink text-ivory"
      >
        <Parallax className="!absolute inset-0">
          <Photo photo={photo} locale={locale} focus={focus} sizes="(min-width: 48rem) 100vw, 115vw" />
        </Parallax>
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgb(36_77_89),rgb(26_40_44/0.76)_58%,rgb(26_40_44/0)_94%)] md:bg-[linear-gradient(to_top,rgb(36_77_89),rgb(26_40_44/0.72)_30%,rgb(26_40_44/0)_72%)]"
        />
        <div className="shell relative pt-48 pb-6 md:pt-60 md:pb-10">{content(heading(title ? "max-w-[20ch] !text-[clamp(2.375rem,11.25vw,3rem)] sm:!text-[clamp(3rem,6.4vw,8rem)]" : "max-w-[12ch]"))}</div>
      </section>
    );

  return (
    <section
      data-reserve-end
      aria-labelledby="final-title"
      className="relative bg-ocean text-ivory lg:flex lg:min-h-[max(118svh,54rem)] lg:items-end"
    >
      <div className="relative h-[118vw] mask-b-from-55% mask-b-to-100% sm:h-[90vw] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[60%] lg:mask-l-from-45% lg:mask-l-to-100% lg:mask-b-from-70%">
        <Photo photo="sunset" locale={locale} focus="50% 48%" sizes="(min-width: 64rem) 60vw, 80vw" />
      </div>
      <div className="shell relative -mt-24 lg:mt-0 lg:pb-6">{content(heading("max-w-[8ch]"))}</div>
    </section>
  );
}
