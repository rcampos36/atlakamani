import { Reveal } from "@/components/motion/reveal";
import { TextLink } from "@/components/ui/text-link";
import { getDictionary } from "@/content/dictionary";
import { reviews } from "@/content/reviews";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n";

export function Reviews({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section aria-labelledby="reviews-title" className="section-y">
      <Reveal className="shell grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12">
        <h2 id="reviews-title" className="display-lg max-w-[16ch] lg:col-span-6 lg:col-start-3">
          {t.reviews.title}
        </h2>
        <div className="lg:col-span-4 lg:col-start-9 lg:pt-3">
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
            <p className="lead max-w-[34ch] text-bark">{t.reviews.emptyText}</p>
          )}
          <div className="mt-5 flex flex-wrap gap-x-9 gap-y-1">
            <TextLink href={site.google.maps} newTab={t.common.newTab}>
              {t.reviews.read}
            </TextLink>
            <TextLink href={site.google.writeReview} newTab={t.common.newTab}>
              {t.reviews.write}
            </TextLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
