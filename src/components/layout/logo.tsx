import Link from "next/link";
import { useLocale, useT } from "@/lib/i18n/locale-context";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  const t = useT();
  const { locale } = useLocale();
  const showHindiLockup = locale === "en";

  return (
    <Link href="/" className="flex items-center gap-3">
      <img
        src="/epfo-logo.png"
        alt=""
        className="h-12 w-12 shrink-0 object-contain"
      />
      <span className={compact ? "hidden lg:block" : "block"}>
        {showHindiLockup ? (
          <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-700">
            {t("brand.orgHi")}
          </span>
        ) : null}
        <span className="block font-display text-lg font-semibold leading-tight text-navy-950">
          {t("brand.org")}
        </span>
        <span className="hidden text-xs text-navy-700 sm:block">{t("brand.ministry")}</span>
      </span>
    </Link>
  );
}
