import { getDictionary } from "@/content/dictionary";
import { elSalvadorPath, mapPoints, mapSize } from "@/content/map-data";
import type { Locale } from "@/lib/i18n";

/** Drawn from real coordinates. No map embed, so no third-party cookies. */
export function CountryMap({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = getDictionary(locale).location;
  const { resort, airport, sanSalvador, sanMiguel } = mapPoints;
  const places = [
    { at: sanSalvador, label: t.mapLabels.sanSalvador, dx: -18, dy: -18, anchor: "end" as const },
    { at: sanMiguel, label: t.mapLabels.sanMiguel, dx: 0, dy: -20, anchor: "middle" as const },
    { at: airport, label: t.mapLabels.airport, dx: 0, dy: -20, anchor: "middle" as const },
  ];
  return (
    <svg
      viewBox={`0 0 ${mapSize.width} ${mapSize.height + 70}`}
      role="img"
      aria-label={t.mapAlt}
      className={`h-auto w-full overflow-visible ${className}`}
    >
      <path d={elSalvadorPath} className="fill-palm" />
      <g className="fill-ivory font-sans text-[34px] sm:text-[24px]">
        {places.map((p) => (
          <g key={p.label}>
            <circle cx={p.at[0]} cy={p.at[1]} r="6" />
            <text x={p.at[0] + p.dx} y={p.at[1] + p.dy} textAnchor={p.anchor}>
              {p.label}
            </text>
          </g>
        ))}
      </g>
      <text x="290" y="560" className="fill-bark font-display text-[40px] sm:text-[32px]" textAnchor="middle">
        {t.mapLabels.ocean}
      </text>
      <g>
        <rect
          x={resort[0] - 11}
          y={resort[1] - 11}
          width="22"
          height="22"
          className="fill-terracotta stroke-ivory"
          strokeWidth="4"
        />
        <text
          x={resort[0]}
          y={resort[1] + 68}
          textAnchor="middle"
          className="fill-ink font-display text-[60px] sm:text-[52px]"
        >
          {t.mapLabels.resort}
        </text>
      </g>
    </svg>
  );
}
