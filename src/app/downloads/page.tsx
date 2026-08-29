"use client";

import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

const downloadIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export default function DownloadsPage() {
  const t = useT();
  const items = downloadIds
    .map((i) => ({ name: t(`dl.d${i}n`), desc: t(`dl.d${i}d`) }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <ContentPage
      crumbs={[{ label: t("nav.downloads") }]}
      title={t("dl.title")}
      description={t("dl.description")}
    >
      <div className="grid gap-3">
        {items.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-4 rounded-2xl border border-navy-100 px-4 py-3">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-navy-700">{item.desc}</p>
            </div>
            <span className="text-xs font-semibold text-navy-600">{t("dl.officialForm")}</span>
          </div>
        ))}
      </div>
    </ContentPage>
  );
}
