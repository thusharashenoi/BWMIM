"use client";

import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

const cbtKeys = ["cbt.c1", "cbt.c2", "cbt.c3", "cbt.c4", "cbt.c5", "cbt.c6", "cbt.c7"] as const;

export default function CbtPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ href: "/about", label: t("nav.about") }, { label: t("nav.cbt") }]}
      title={t("pg.cbtTitle")}
    >
      <p>{t("pg.cbtLead")}</p>
      <h2>{t("pg.composition")}</h2>
      <ul>
        {cbtKeys.map((key) => (
          <li key={key}>{t(key)}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
