import Link from "next/link";
import { useT } from "@/lib/i18n/locale-context";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  const t = useT();

  return (
    <Link href="/" className="flex items-center gap-3">
      <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-white shadow-card">
        <span className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-saffron" />
        <span className="absolute inset-x-0 bottom-0 h-1 rounded-b-2xl bg-india-green" />
        <span className="font-display text-sm font-bold tracking-tight">EPF</span>
      </span>
      <span className={compact ? "hidden lg:block" : "block"}>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-700">
          {t("brand.orgHi")}
        </span>
        <span className="block font-display text-lg font-semibold leading-tight text-navy-950">
          {t("brand.org")}
        </span>
        <span className="hidden text-xs text-navy-700 sm:block">{t("brand.ministry")}</span>
      </span>
    </Link>
  );
}
