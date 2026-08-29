"use client";

import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";
import { useT } from "@/lib/i18n/locale-context";

const serviceKeys = ["penS.s1", "penS.s2", "penS.s3", "penS.s4", "penS.s5"] as const;

export default function PensionersPortalPage() {
  const t = useT();

  return (
    <ContentPage crumbs={[{ label: t("nav.pensionersPortal") }]} title={t("nav.pensionersPortal")}>
      <AlertBanner tone="success" title={t("pg.jeevanTitle")}>
        {t("pg.jeevanBody")}
      </AlertBanner>
      <p className="mt-6">{t("official.forPensioners")}</p>
      <ul>
        {serviceKeys.map((key) => (
          <li key={key}>{t(key)}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
