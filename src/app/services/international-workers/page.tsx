"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialSsaCountries } from "@/lib/data/official";
import { useT } from "@/lib/i18n/locale-context";

export default function IwPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ href: "/services", label: t("nav.services") }, { label: t("nav.forIw") }]}
      title={t("nav.forIw")}
    >
      <p>{t("official.iwIntro")}</p>
      <h2>{t("pg.ssa")}</h2>
      <p>{t("pg.coc")}</p>
      <ul className="grid sm:grid-cols-2">
        {officialSsaCountries.map((country) => (
          <li key={country}>{country}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
