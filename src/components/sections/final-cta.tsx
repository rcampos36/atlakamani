import { Reveal } from "@/components/motion/reveal";
import { Parallax } from "@/components/motion/scroll-effects";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import { getDictionary } from "@/content/dictionary";
import type { PhotoKey } from "@/content/images";
import type { Locale } from "@/lib/i18n";
import { whatsappUrl } from "@/lib/whatsapp";

export function FinalCta({ locale, photo = "sunset" }: { locale: Locale; photo?: PhotoKey }) {
  const t = getDictionary(locale);
  return (
    <section
      data-reserve-end
      aria-labelledby="final-title"
      className="bg-ocean text-ivory lg:grid lg:min-h-[max(100svh,46rem)] lg:grid-cols-12"
    >
      <Parallax className="aspect-[4/5] sm:aspect-[3/2] lg:order-2 lg:col-span-5 lg:col-start-8 lg:aspect-auto">
        <Photo photo={photo} locale={locale} sizes="(min-width: 64rem) 42vw, 100vw" />
      </Parallax>
      <div className="shell relative flex flex-col justify-end overflow-hidden py-16 md:py-20 lg:col-span-7 lg:row-start-1">
        <span
          aria-hidden
          className="wave-mark pointer-events-none absolute -top-16 -left-16 hidden size-112 opacity-[0.06] lg:block"
        />
        <Reveal className="relative">
          <h2 id="final-title" className="display-xl max-w-[9ch] !text-[clamp(3.25rem,8vw,9.5rem)]">
            {t.final.title}
          </h2>
          <p className="lead mt-8 max-w-[40ch] text-sand">{t.final.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={whatsappUrl(`${t.reservation.message.greeting}\n\n${t.reservation.message.closing}`)}
              variant="ivory"
              newTab={t.common.newTab}
            >
              <WhatsAppIcon />
              {t.final.whatsapp}
            </ButtonLink>
            <ReserveButton variant="outlineLight">{t.final.dates}</ReserveButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
