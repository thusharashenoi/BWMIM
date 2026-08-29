"use client";

import { ContentPage } from "@/components/layout/content-page";
import { whatsNew } from "@/lib/data/mock-member";
import { useT } from "@/lib/i18n/locale-context";

export default function TendersPage() {
  const t = useT();
  return (
    <ContentPage crumbs={[{ label: t("nav.tenders") }]} title={t("nav.tenders")}>
      <ul className="mt-2 space-y-3">
        {whatsNew
          .filter((item) => ["n1", "n3", "n4", "n6", "n7"].includes(item.id))
          .map((item) => (
            <li key={item.id} className="rounded-2xl border border-navy-100 px-4 py-3">
              <p className="text-xs text-navy-600">{item.date}</p>
              <p className="font-semibold">{t(`news.${item.id}`)}</p>
            </li>
          ))}
      </ul>
    </ContentPage>
  );
}
