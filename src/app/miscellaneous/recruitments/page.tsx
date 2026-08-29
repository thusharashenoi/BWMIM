"use client";

import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

export default function RecruitmentsPage() {
  const t = useT();

  return (
    <ContentPage crumbs={[{ label: t("nav.recruitments") }]} title={t("nav.recruitments")}>
      <p>{t("pg.recLead")}</p>
      <ul>
        <li>{t("pg.rec1")}</li>
        <li>{t("pg.rec2")}</li>
        <li>{t("pg.rec3")}</li>
        <li>{t("pg.rec4")}</li>
      </ul>
    </ContentPage>
  );
}
