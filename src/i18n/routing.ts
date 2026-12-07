import { MT_LANGUAGES, WEB_CHECKED_LANGUAGES } from "@pieai/swimmer-i18n-kit/web-languages";

/**
 * Two authored locales, and only two.
 *
 * ZH and EN are written by hand and reviewed. Every other language is a
 * one-click hop to Google's translation proxy (see `MACHINE_LOCALES`) — we
 * do not ship half-checked JSON for nine languages nobody on the team can
 * proofread. When a locale earns a real translation it moves out of
 * `MACHINE_LOCALES` and into `locales`, and nothing else changes.
 */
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

/**
 * Languages served by Google's translate proxy rather than by us.
 *
 * Derived from `@pieai/swimmer-i18n-kit/web-languages`: every preset language
 * without a checked catalog on this site (`WEB_CHECKED_LANGUAGES` gaps plus
 * `MT_LANGUAGES`) routes through the Google machine-translation path and is
 * marked only in the language picker.
 */
const AUTHORED_CATALOG_CODES = new Set<string>(
  routing.locales.map((l) => (l === "zh" ? "zh-CN" : l)),
);

export const MACHINE_LOCALES: readonly {
  readonly code: string;
  readonly label: string;
  readonly dir: "ltr" | "rtl";
}[] = Object.freeze(
  Array.from(
    new Map(
      [...WEB_CHECKED_LANGUAGES, ...MT_LANGUAGES]
        .filter((language) => !AUTHORED_CATALOG_CODES.has(language.code))
        .map((language) => [
          language.code,
          { code: language.code, label: language.nativeName, dir: language.dir },
        ]),
    ).values(),
  ),
);

/**
 * Build a Google translate-proxy URL for an absolute page URL.
 *
 * The proxy addresses a site as `host-with-dashes.translate.goog`, so
 * `swimmerparty.swiminai.com` becomes `swimmerparty-swiminai-com.translate.goog`.
 * We always translate FROM the English build: machine translation out of
 * English is markedly better than out of Chinese for every target here.
 */
export function machineTranslateUrl(siteUrl: string, pathname: string, target: string): string {
  const host = new URL(siteUrl).host.replaceAll("-", "--").replaceAll(".", "-");
  // Preserve page state without allowing the path to replace the trusted proxy origin.
  const source = new URL(pathname, siteUrl);
  const url = new URL(`https://${host}.translate.goog`);
  url.pathname = source.pathname;
  url.search = source.search;
  url.hash = source.hash;
  url.searchParams.set("_x_tr_sl", "en");
  url.searchParams.set("_x_tr_tl", target);
  url.searchParams.set("_x_tr_hl", target);
  return url.toString();
}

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
