"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

const serviceKeys = ["penS.s1", "penS.s2", "penS.s3", "penS.s4", "penS.s5"] as const;

export default function PensionersServicesPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ href: "/services", label: t("nav.services") }, { label: t("nav.forPensioners") }]}
      title={t("nav.forPensioners")}
    >
      <p>{t("official.forPensioners")}</p>
      <h2>{t("pg.servicesHeading")}</h2>
      <ul>
        {serviceKeys.map((key) => (
          <li key={key}>{t(key)}</li>
        ))}
      </ul>
      <Link href="/pensioners" className="btn-primary mt-2">
        {t("pg.openPensioners")}
      </Link>
    </ContentPage>
  );
}
