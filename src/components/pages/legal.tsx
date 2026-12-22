import { legalUpdated, privacy, terms } from "@/content/legal";
import type { Locale } from "@/lib/i18n";

export function LegalPage({ locale, document }: { locale: Locale; document: "privacy" | "terms" }) {
  const doc = (document === "privacy" ? privacy : terms)[locale];
  const updated = new Intl.DateTimeFormat(locale === "es" ? "es-SV" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(legalUpdated));
  return (
    <article className="shell pt-36 pb-[clamp(5rem,11vw,11rem)] md:pt-48">
      <header className="grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-12">
        <h1 className="enter display-xl !text-[clamp(3rem,7.2vw,8.5rem)] lg:col-span-12">{doc.title}</h1>
        <p className="text-bark lg:col-span-3">
          {doc.updatedLabel}: <time dateTime={legalUpdated}>{updated}</time>
        </p>
        <p className="lead max-w-[60ch] lg:col-span-7 lg:col-start-5">{doc.intro}</p>
      </header>
      <div className="mt-16 md:mt-24">
        {doc.sections.map((section) => (
          <section
            key={section.title}
            className="grid grid-cols-1 gap-x-10 gap-y-4 border-t border-driftwood/35 py-10 lg:grid-cols-12"
          >
            <h2 className="display-md !text-[clamp(1.625rem,2vw,2rem)] lg:col-span-4">{section.title}</h2>
            <div className="max-w-[65ch] space-y-4 lg:col-span-7 lg:col-start-5">
              {section.blocks.map((block) =>
                typeof block === "string" ? (
                  <p key={block}>{block}</p>
                ) : (
                  <ul key={block.list[0]} className="list-[square] space-y-3 pl-5 marker:text-terracotta">
                    {block.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
