"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

export default function ServicesIndexPage() {
  const t = useT();
  const items = [
    [t("nav.forEmployees"), "/services/employees"],
    [t("nav.forEmployers"), "/services/employers"],
    [t("nav.forPensioners"), "/services/pensioners"],
    [t("nav.forIw"), "/services/international-workers"],
    [t("nav.faq"), "/faq"],
    [t("nav.downloads"), "/downloads"],
  ] as const;

  return (
    <ContentPage crumbs={[{ label: t("nav.services") }]} title={t("nav.services")}>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(([label, href]) => (
          <Link key={href} href={href} className="rounded-2xl border border-navy-100 px-4 py-3 font-semibold hover:bg-navy-50">
            {label}
          </Link>
        ))}
      </div>
    </ContentPage>
  );
}
