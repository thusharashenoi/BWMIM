"use client";

import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

export default function RtiPage() {
  const t = useT();

  return (
    <ContentPage crumbs={[{ label: t("nav.rti") }]} title={t("pg.rtiTitle")}>
      <p>{t("official.rti")}</p>
      <h2>{t("pg.rtiResources")}</h2>
      <ul>
        <li>{t("pg.rtiOnline")}</li>
        <li>{t("pg.rtiBrief")}</li>
        <li>{t("pg.rtiHandbook")}</li>
        <li>{t("pg.rtiGuide")}</li>
        <li>{t("pg.rtiVigilance")}</li>
      </ul>
    </ContentPage>
  );
}
