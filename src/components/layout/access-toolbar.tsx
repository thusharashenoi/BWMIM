"use client";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useFontScale } from "@/lib/a11y/font-scale";
import { useT } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";

export function AccessToolbar({ variant = "light" }: { variant?: "light" | "dark" }) {
  const t = useT();
  const { decrease, reset, increase, canDecrease, canIncrease, scale } = useFontScale();
  const dark = variant === "dark";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div
        className={cn(
          "inline-flex items-center overflow-hidden rounded-full border",
          dark ? "border-white/20 bg-white/10 text-white" : "border-navy-200 bg-white text-navy-900",
        )}
        role="group"
        aria-label={t("common.fontSize")}
      >
        <button
          type="button"
          className={cn(
            "px-2.5 py-1 text-xs font-semibold disabled:opacity-40",
            dark ? "hover:bg-white/10" : "hover:bg-navy-50",
          )}
          onClick={decrease}
          disabled={!canDecrease}
          aria-label={t("common.fontDecrease")}
        >
          A−
        </button>
        <button
          type="button"
          className={cn(
            "border-x px-2.5 py-1 text-sm font-bold disabled:opacity-40",
            dark ? "border-white/20 hover:bg-white/10" : "border-navy-200 hover:bg-navy-50",
            scale === 1 && (dark ? "bg-white/15" : "bg-navy-50"),
          )}
          onClick={reset}
          aria-label={t("common.fontReset")}
        >
          A
        </button>
        <button
          type="button"
          className={cn(
            "px-2.5 py-1 text-base font-semibold disabled:opacity-40",
            dark ? "hover:bg-white/10" : "hover:bg-navy-50",
          )}
          onClick={increase}
          disabled={!canIncrease}
          aria-label={t("common.fontIncrease")}
        >
          A+
        </button>
      </div>
      <LanguageSwitcher variant={variant} />
    </div>
  );
}
