import type { MetadataRoute } from "next";
import { categorySlugs } from "@/lib/products";
import { locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

const base = siteUrl;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/products",
    "/global",
    "/contact",
    ...categorySlugs.map((s) => `/products/${s}`),
  ];

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${base}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: {
          ko: `${base}/ko${path}`,
          en: `${base}/en${path}`,
        },
      },
    }))
  );
}
