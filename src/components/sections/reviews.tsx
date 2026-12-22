import { Reveal } from "@/components/motion/reveal";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { reviews } from "@/content/reviews";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section aria-labelledby="reviews-title" className="pb-[clamp(5rem,11vw,11rem)]">
      <Reveal className="shell">
        <div className="inlay grid grid-cols-1 gap-x-10 gap-y-8 pt-8 md:pt-12 lg:grid-cols-12">
          <h2 id="reviews-title" className="display-md max-w-[16ch] lg:col-span-4">
            {t.reviews.title}
          </h2>
          <div className="lg:col-span-6 lg:col-start-7">
            {reviews.length > 0 ? (
              <ul className="space-y-12">
                {reviews.map((review) => (
                  <li key={review.url}>
                    <figure>
                      <blockquote lang={review.lang} className="display-md">
                        <p>{review.quote}</p>
                      </blockquote>
                      <figcaption className="mt-4 text-bark">
                        {review.author}, {review.source}.{" "}
                        <a href={review.url} className="underline underline-offset-4">
                          {t.reviews.original}
                        </a>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="lead max-w-[48ch] text-bark">{t.reviews.emptyText}</p>
            )}
            <div className="mt-6 flex flex-wrap gap-x-10 gap-y-2">
              <TextLink href={site.google.maps} newTab={t.common.newTab}>
                {t.reviews.read}
              </TextLink>
              <TextLink href={site.google.writeReview} newTab={t.common.newTab}>
                {t.reviews.write}
              </TextLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
