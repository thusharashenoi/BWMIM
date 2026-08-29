"use client";

import { localeMeta } from "@/lib/i18n/dictionaries";
import { useLocale, useT } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ variant = "dark" }: { variant?: "light" | "dark" }) {
  const { locale, setLocale } = useLocale();
  const t = useT();
  const dark = variant === "dark";

  return (
    <label className={cn("inline-flex items-center gap-2 text-xs", dark ? "text-white/80" : "text-navy-800")}>
      <span className="sr-only sm:not-sr-only">{t("common.language")}</span>
      <select
        className={cn(
          "rounded-full border px-2.5 py-1 text-xs outline-none",
          dark ? "border-white/20 bg-white/10 text-white" : "border-navy-200 bg-white text-navy-900",
        )}
        value={locale}
        onChange={(e) => setLocale(e.target.value as typeof locale)}
        aria-label={t("common.language")}
      >
        {localeMeta.map((item) => (
          <option key={item.id} value={item.id} className="text-ink">
            {item.native}
          </option>
        ))}
      </select>
    </label>
  );
}
