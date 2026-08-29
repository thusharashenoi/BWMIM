"use client";

import Link from "next/link";
import { whatsNew } from "@/lib/data/mock-member";
import { useT } from "@/lib/i18n/locale-context";

export function LoginWhatsNewBar() {
  const t = useT();
  const items = whatsNew.map((item, i) => (
    <span key={`${item.id}-${i}`} className="inline-flex items-center gap-3">
      <span className="text-white/50">•</span>
      <Link href={item.href} className="hover:underline">
        <span className="mr-2 text-[11px] font-semibold text-saffron">{item.date}</span>
        {t(`news.${item.id}`)}
      </Link>
    </span>
  ));

  return (
    <div className="z-30 flex shrink-0 items-center gap-3 border-t border-navy-800 bg-navy-950 px-3 py-2">
      <span className="shrink-0 animate-login-glow rounded-full bg-saffron px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
        {t("news.badge")}
      </span>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="animate-ticker whitespace-nowrap text-sm text-white">
          {items}
          {items}
        </div>
      </div>
      <Link href="/news" className="hidden shrink-0 text-xs font-semibold text-white/80 hover:text-white hover:underline sm:inline">
        {t("news.seeAll")}
      </Link>
    </div>
  );
}
