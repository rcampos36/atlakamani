import { ImageReveal, Reveal } from "@/components/motion/reveal";
import { ReserveButton } from "@/components/reservation/reservation-provider";
import { Experiences } from "@/components/sections/experiences";
import { FinalCta } from "@/components/sections/final-cta";
import { PageIntro } from "@/components/sections/page-intro";
import { Photo } from "@/components/ui/photo";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDictionary } from "@/content/dictionary";
import { experienceRows, services } from "@/content/services";
import type { Locale } from "@/lib/i18n";

export function SurfPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const [boards, pool, beach] = experienceRows;
  return (
    <>
      <PageIntro
        title={t.surf.title}
        lead={t.surf.lead}
        locale={locale}
        photo="waveBarrel"
        focus="42% 78%"
        layout="wide"
      />

      <section aria-labelledby="boards-title" className="section-y">
        <div className="shell grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:order-2 md:col-span-5 md:col-start-8">
            <h2 id="boards-title" className="display-lg">
              {t.surf.boardsTitle}
            </h2>
            <p className="lead mt-6 max-w-[42ch] text-bark">{t.surf.boardsText}</p>
            <p className="display-md mt-8 text-clay">{services.boards.price?.[locale]}</p>
            <ReserveButton className="mt-8">{t.common.reserve}</ReserveButton>
            <p className="mt-10 max-w-[52ch] border-t border-driftwood/35 pt-5 text-[0.9375rem] text-bark">
              {t.surf.safety}
            </p>
          </Reveal>
          <ImageReveal className="relative aspect-[4/5] md:order-1 md:col-span-6">
            <Photo photo="boardRackClose" locale={locale} sizes="(min-width: 48rem) 50vw, 100vw" />
          </ImageReveal>
        </div>
      </section>

      <section aria-labelledby="more-title" className="pb-[clamp(5rem,11vw,11rem)]">
        <div className="shell">
          <SectionHeading id="more-title" title={t.surf.moreTitle} text={t.home.experiences.text} />
          <Experiences
            locale={locale}
            rows={[
              { photo: pool.photo, services: pool.services },
              { photo: "sunLoungers", services: [boards.services[1], beach.services[0]] },
              { photo: beach.photo, services: [beach.services[1]] },
            ]}
          />
        </div>
      </section>
      <FinalCta locale={locale} />
    </>
  );
}
