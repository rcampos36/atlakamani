import { formatHour, meals } from "@/content/services";
import type { Locale } from "@/lib/i18n";

const START = 7;
const END = 21;
const percent = (hour: number) => `${((hour - START) / (END - START)) * 100}%`;

/** Meal times drawn to scale along one day. Becomes a plain list on small screens. */
export function DayLine({ locale, tone }: { locale: Locale; tone: "dark" | "light" }) {
  const soft = tone === "light" ? "text-sand" : "text-bark";
  return (
    <div>
      <ul className="lg:relative lg:h-44">
        {meals.map((meal) => (
          <li
            key={meal.id}
            className="border-t border-current/30 py-6 lg:absolute lg:inset-y-0 lg:left-(--left) lg:w-(--width) lg:border-0 lg:py-0"
            style={
              { "--left": percent(meal.from), "--width": `calc(${percent(START + meal.to - meal.from)})` } as never
            }
          >
            <span aria-hidden className="mb-6 hidden h-[9px] bg-terracotta lg:block" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 lg:block">
              <h3 className="display-md">{meal.name[locale]}</h3>
              <p className="tabular-nums lg:mt-3 lg:text-left lg:whitespace-nowrap">
                <time>{formatHour(meal.from, locale)}</time> – <time>{formatHour(meal.to, locale)}</time>
              </p>
            </div>
            <p className={`mt-1 text-[0.9375rem] lg:whitespace-nowrap ${soft}`}>{meal.note[locale]}</p>
          </li>
        ))}
        <li aria-hidden className="absolute inset-x-0 top-1 -z-0 hidden h-px bg-current opacity-30 lg:block" />
      </ul>
    </div>
  );
}
