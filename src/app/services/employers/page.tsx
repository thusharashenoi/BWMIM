"use client";

import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

const serviceKeys = ["erS.s1", "erS.s2", "erS.s3", "erS.s4", "erS.s5", "erS.s6", "erS.s7", "erS.s8"] as const;

export default function EmployersPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ href: "/services", label: t("nav.services") }, { label: t("nav.forEmployers") }]}
      title={t("nav.forEmployers")}
    >
      <p>{t("official.forEmployers")}</p>
      <h2>{t("pg.servicesHeading")}</h2>
      <ul>
        {serviceKeys.map((key) => (
          <li key={key}>{t(key)}</li>
        ))}
      </ul>
      <Link href="/employer/login" className="btn-primary mt-2">
        {t("nav.employerPortal")}
      </Link>
    </ContentPage>
  );
}
