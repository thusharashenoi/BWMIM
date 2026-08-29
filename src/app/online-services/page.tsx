"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { officialOnlineServices } from "@/lib/data/official";
import { useT } from "@/lib/i18n/locale-context";

export default function OnlineServicesPage() {
  const t = useT();
  return (
    <ContentPage crumbs={[{ label: t("home.onlineServices") }]} title={t("home.onlineServices")}>
      <div className="grid gap-3 sm:grid-cols-2">
        {officialOnlineServices.map((item) => (
          <Link key={item.labelKey} href={item.href} className="rounded-2xl border border-navy-100 px-4 py-3 font-semibold hover:bg-navy-50">
            {t(item.labelKey)}
          </Link>
        ))}
      </div>
    </ContentPage>
  );
}
