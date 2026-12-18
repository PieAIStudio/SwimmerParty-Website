"use client";

import { useSiteLocale, useSiteI18n } from "@/i18n/client";
import { useRouter } from "next/navigation";
import { usePathname } from "@/i18n/navigation";
import { hasLocale, localePath, routing } from "@/i18n/routing";
import { GameLanguageMenu } from "@pieai/swimmer-ui-kit";

/** Authored locales retain the current path, query and hash. */
export function LanguageMenu({ variant = "rail" }: { variant?: "rail" | "panel" }) {
  const { t } = useSiteI18n();
  const active = useSiteLocale();
  const pathname = usePathname();
  const router = useRouter();
  const options = routing.locales.map((id) => ({
    id,
    label: t(id === "zh" ? "common.languageName.zh" : "common.languageName.en"),
    meta: "",
  }));
  function select(id: string) {
    if (!hasLocale(routing.locales, id) || id === active) return;
    router.push(`${localePath(pathname, id)}${window.location.search}${window.location.hash}`);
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
