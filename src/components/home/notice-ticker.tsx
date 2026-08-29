"use client";

import { useT } from "@/lib/i18n/locale-context";

export function NoticeTicker() {
  const t = useT();
  const text = [t("ticker.t1"), t("ticker.t2"), t("ticker.t3"), t("news.n8"), t("ticker.t4"), t("ticker.t5")].join("   •   ");

  return (
    <div className="border-b border-amber-200 bg-amber-50">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
        <span className="shrink-0 rounded-full bg-rose-700 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
          {t("ticker.badge")}
        </span>
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <p className="animate-ticker whitespace-nowrap text-sm text-navy-900">{text}</p>
        </div>
      </div>
    </div>
  );
}
