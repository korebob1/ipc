export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ko";

export function isLocale(x: string): x is Locale {
  return (locales as readonly string[]).includes(x);
}

// 로케일 접두사를 붙인 경로 (href="/about" → "/ko/about")
export function localePath(locale: Locale, href: string): string {
  if (href.startsWith("#")) return href; // 앵커
  const clean = href === "/" ? "" : href;
  return `/${locale}${clean}`;
}
