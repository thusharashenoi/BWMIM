"use client";

import { ContentPage } from "@/components/layout/content-page";
import { offices } from "@/lib/data/mock-member";
import { useT } from "@/lib/i18n/locale-context";

const hier = [1, 2, 3, 4, 5, 6] as const;
const dir = [1, 2, 3, 4, 5] as const;

export default function OrganisationPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ href: "/about", label: t("nav.about") }, { label: t("nav.organisation") }]}
      title={t("pg.orgTitle")}
      description={t("pg.orgDesc")}
    >
      <p>{t("pg.orgLead")}</p>
      <h2>{t("pg.hierarchy")}</h2>
      <ul>
        {hier.map((i) => (
          <li key={i}>
            <strong>{t(`hier.r${i}`)}</strong> — {t(`hier.n${i}`)}
          </li>
        ))}
      </ul>
      <h2>{t("pg.keyEst")}</h2>
      <ul>
        {dir.map((i) => (
          <li key={i}>
            <strong>{t(`dir.t${i}`)}</strong> — {t(`dir.b${i}`)}
          </li>
        ))}
      </ul>
      <h2>{t("pg.fieldOffices")}</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {offices.map((office) => (
          <li key={office} className="rounded-xl bg-navy-50 px-3 py-2">
            {office}
          </li>
        ))}
      </ul>
    </ContentPage>
  );
}
