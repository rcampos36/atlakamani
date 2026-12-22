import type { MetadataRoute } from "next";
import { locales, pageKeys, routes } from "@/lib/i18n";
import { languageAlternates } from "@/lib/seo";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return pageKeys.flatMap((page) =>
    locales.map((locale) => ({
      url: `${site.url}${routes[page][locale]}`,
      alternates: { languages: languageAlternates(page) },
    })),
  );
}
