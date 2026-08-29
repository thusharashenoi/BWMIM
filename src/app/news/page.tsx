"use client";

import { ContentPage } from "@/components/layout/content-page";
import { whatsNew } from "@/lib/data/mock-member";
import { useT } from "@/lib/i18n/locale-context";

export default function NewsPage() {
  const t = useT();
  return (
    <ContentPage crumbs={[{ label: t("home.newsTitle") }]} title={t("home.newsTitle")}>
      <ul className="space-y-3">
        {whatsNew.map((item) => (
          <li key={item.id} className="rounded-2xl border border-navy-100 px-4 py-3">
            <p className="text-xs text-navy-600">{item.date}</p>
            <p className="font-semibold">{t(`news.${item.id}`)}</p>
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
