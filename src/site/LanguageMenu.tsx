"use client";

import { useSiteLocale, useSiteI18n } from "@/i18n/client";
import { useRouter } from "next/navigation";
import { usePathname } from "@/i18n/navigation";
import { mtPickerLabel } from "@pieai/swimmer-i18n-kit/mt";
import { catalogLocale, localePath, MACHINE_LOCALES, machineTranslateUrl } from "@/i18n/routing";
import { SITE } from "@/content/site";
import { GameLanguageMenu } from "@pieai/swimmer-ui-kit";

/** Authored locales retain the current path, query and hash. */
export function LanguageMenu({ variant = "rail" }: { variant?: "rail" | "panel" }) {
  const { t } = useSiteI18n();
  const active = useSiteLocale();
  const pathname = usePathname();
  const router = useRouter();
  const uiLanguage = catalogLocale(active);
  const options = [
    { id: "zh", label: t("common.languageName.zh"), meta: "" },
    { id: "en", label: t("common.languageName.en"), meta: "" },
    ...MACHINE_LOCALES.map((machine) => ({
      id: machine.code,
      label: mtPickerLabel(
        { code: machine.code, nativeName: machine.label, dir: machine.dir },
        uiLanguage,
      ),
      meta: "",
    })),
  ];
  function select(id: string) {
    if (id === "zh" || id === "en") {
      router.push(`${localePath(pathname, id)}${window.location.search}${window.location.hash}`);
      return;
    }
    const englishPath = `/en${pathname === "/" ? "" : pathname}${window.location.search}${window.location.hash}`;
    window.open(machineTranslateUrl(SITE.url, englishPath, id), "_blank", "noopener,noreferrer");
  }
  return (
    <GameLanguageMenu
      className={variant === "rail" ? "relative z-10" : "sp-language-panel w-full"}
      label={t("common.language")}
      currentLabel={t(active === "zh" ? "common.languageName.zh" : "common.languageName.en")}
      value={active}
      options={options}
      onSelect={select}
    />
  );
}
