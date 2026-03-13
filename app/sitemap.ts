import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SECTION_PATHS } from "@/lib/data/sections";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://acme.example";
const LAST_MODIFIED = new Date();
const ROUTE_PATHS = ["/", ...SECTION_PATHS];

function withLocalePrefix(locale: string, path: string) {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.flatMap((locale) =>
    ROUTE_PATHS.map((path) => ({
      url: new URL(withLocalePrefix(locale, path), BASE_URL).toString(),
      lastModified: LAST_MODIFIED,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.8,
    })),
  );
}
