"use client";

import { ContentPage } from "@/components/layout/content-page";
import { officialCpfc, officialHeadOffice } from "@/lib/data/official";
import { useT } from "@/lib/i18n/locale-context";

export default function WhosWhoPage() {
  const t = useT();
  const people = [
    { role: t("who.chair"), name: t("who.chairName") },
    { role: t("who.vice"), name: t("who.viceName") },
    { role: t("official.cpfcRole"), name: officialCpfc.name },
  ];

  return (
    <ContentPage
      crumbs={[{ href: "/about", label: t("nav.about") }, { label: t("nav.whosWho") }]}
      title={t("nav.whosWho")}
    >
      <p>{t("official.cpfcNote")}</p>
      <div className="mt-6 grid gap-3">
        {people.map((person) => (
          <div key={person.role} className="rounded-2xl border border-navy-100 px-4 py-3">
            <p className="text-xs uppercase tracking-wider text-navy-600">{person.role}</p>
            <p className="font-semibold">{person.name}</p>
          </div>
        ))}
      </div>
      <h2>{t("dir.t1")}</h2>
      <p>
        {officialHeadOffice.lines.join(", ")}
        <br />
        {t("pg.telephone")}: {officialHeadOffice.phone} · {t("pg.fax")}: {officialHeadOffice.fax}
        <br />
        {t("pg.email")}: {officialHeadOffice.email}
      </p>
    </ContentPage>
  );
}
