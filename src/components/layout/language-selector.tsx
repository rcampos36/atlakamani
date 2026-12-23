"use client";

import { usePathname } from "next/navigation";
import { translatePath, type Locale } from "@/lib/i18n";

const names: Record<Locale, string> = { es: "Español", en: "English" };

type Props = { locale: Locale; label: string; className?: string };

/** Only the language you can switch to, for headers with little room. */
export function LanguageSwitch({ locale, className = "" }: Omit<Props, "label">) {
  const target: Locale = locale === "es" ? "en" : "es";
  return (
    <a
      href={translatePath(usePathname(), target)}
      hrefLang={target}
      lang={target}
      aria-label={`${target.toUpperCase()}, ${names[target]}`}
      className={`grid h-12 min-w-11 place-items-center underline-offset-8 hover:underline active:opacity-60 ${className}`}
    >
      {target.toUpperCase()}
    </a>
  );
}

export function LanguageSelector({ locale, label }: Props) {
  const pathname = usePathname();
  return (
    <div role="group" aria-label={label} className="flex items-center text-[0.9375rem]">
      {(["es", "en"] as const).map((target, i) => (
        <span key={target} className="flex items-center">
          {i > 0 && <span aria-hidden className="h-3 w-px bg-current opacity-50" />}
          {/* A plain anchor: each language has its own root layout and html lang. */}
          <a
            href={translatePath(pathname, target)}
            hrefLang={target}
            lang={target}
            aria-current={target === locale ? "true" : undefined}
            aria-label={`${target.toUpperCase()}, ${names[target]}`}
            className={`grid h-11 min-w-11 place-items-center px-2 underline-offset-8 hover:underline ${
              target === locale ? "font-semibold" : ""
            }`}
          >
            {target.toUpperCase()}
          </a>
        </span>
      ))}
    </div>
  );
}
