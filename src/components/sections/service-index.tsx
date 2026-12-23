import { Reveal } from "@/components/motion/reveal";
import { services, type ServiceId } from "@/content/services";
import type { Locale } from "@/lib/i18n";

/** Services set as an index: the names carry the page, the prices stay quiet. */
export function ServiceIndex({ locale, ids }: { locale: Locale; ids: ServiceId[] }) {
  return (
    <ul className="space-y-10 md:space-y-5">
      {ids.map((id) => {
        const service = services[id];
        return (
          <li key={id} className="md:min-h-27">
            <Reveal className="grid grid-cols-1 items-baseline gap-x-10 gap-y-2 md:grid-cols-12">
              <h3 className="display-lg !text-[clamp(2.25rem,4.2vw,4.75rem)] md:col-span-7">
                {service.name[locale]}
              </h3>
              <p className="max-w-[40ch] text-bark md:col-span-5">
                {service.description[locale]}
                {service.price && (
                  <span className="block font-medium text-clay">{service.price[locale]}</span>
                )}
              </p>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
