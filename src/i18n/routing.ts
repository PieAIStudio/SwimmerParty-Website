/** Only the two reviewed catalogs have native routes. */
export const routing = {
  locales: ["zh", "en"],
  defaultLocale: "en",
  localePrefix: "always",
} as const;

export type AppLocale = (typeof routing.locales)[number];

export const LOCALE_HTML_LANG: Record<AppLocale, string> = {
  zh: "zh-Hans",
  en: "en",
};

/** OpenGraph locale codes, which use underscores and full regions. */
export const LOCALE_OG: Record<AppLocale, string> = {
  zh: "zh_CN",
  en: "en_US",
};

export function hasLocale<T extends string>(locales: readonly T[], value: unknown): value is T {
  return typeof value === "string" && locales.includes(value as T);
}
export function catalogLocale(locale: AppLocale): string {
  return locale === "zh" ? "zh-CN" : locale;
}
export function localePath(href: string, locale: AppLocale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  return `/${locale}${href === "/" ? "" : href}`;
}

/** Separate explicit locale-shaped prefixes from ordinary unprefixed pages. */
export function withoutUnsupportedLocale(pathname: string): string | null {
  const segment = pathname.split("/")[1] ?? "";
  // /kit is the only unprefixed page with a two- or three-letter route segment.
  if (segment === "kit" || hasLocale(routing.locales, segment)) return null;
  return /^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(segment)
    ? pathname.slice(segment.length + 1) || "/"
    : null;
}
