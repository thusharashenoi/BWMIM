"use client";

import { localeMeta } from "@/lib/i18n/dictionaries";
import { useLocale, useT } from "@/lib/i18n/locale-context";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const t = useT();

  return (
    <label className="inline-flex items-center gap-2 text-xs text-white/80">
      <span className="sr-only sm:not-sr-only">{t("common.language")}</span>
      <select
        className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs text-white outline-none"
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
