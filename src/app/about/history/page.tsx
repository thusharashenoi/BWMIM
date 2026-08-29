"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialHistory } from "@/lib/data/official";
import { useT } from "@/lib/i18n/locale-context";

const histKeys = ["hist.h1", "hist.h2", "hist.h3", "hist.h4", "hist.h5", "hist.h6", "hist.h7", "hist.h8", "hist.h9", "hist.h10", "hist.h11", "hist.h12"] as const;

export default function HistoryPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ href: "/about", label: t("nav.about") }, { label: t("nav.history") }]}
      title={t("pg.historyTitle")}
      description={t("pg.historyDesc")}
    >
      <p>{t("pg.historyLead")}</p>
      <ol className="mt-6 space-y-4">
        {officialHistory.map(([year], index) => (
          <li key={year} className="grid grid-cols-[110px_1fr] gap-4">
            <span className="font-display text-base font-semibold text-navy-800">{year}</span>
            <span>{t(histKeys[index])}</span>
          </li>
        ))}
      </ol>
    </ContentPage>
  );
}
