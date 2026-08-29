"use client";

import { ContentPage } from "@/components/layout/content-page";
import { offices } from "@/lib/data/mock-member";
import { officialCpfc, officialHeadOffice } from "@/lib/data/official";
import { useT } from "@/lib/i18n/locale-context";

const dir = [1, 2, 3, 4, 5] as const;

export default function ContactPage() {
  const t = useT();

  return (
    <ContentPage crumbs={[{ label: t("nav.contact") }]} title={t("pg.contactTitle")}>
      <h2>{t("official.hoName")}</h2>
      <p>
        <span>
          {t("official.hoLine1")}
          <br />
        </span>
        <span>
          {t("official.hoLine2")}
          <br />
        </span>
        <span>
          {t("official.hoLine3")}
          <br />
        </span>
        <span>
          {t("official.hoLine4")}
          <br />
        </span>
        {t("pg.telephone")}: {officialHeadOffice.phone}
        <br />
        {t("pg.fax")}: {officialHeadOffice.fax}
        <br />
        {t("pg.email")}: {officialHeadOffice.email}
      </p>
      <p>
        <strong>{t("pg.cpfc")}:</strong> {officialCpfc.name}
        <br />
        {t("pg.nationalHelpline")} {officialHeadOffice.helpline} ({t("footer.helplineHours")})
        <br />
        {t("office.sms")}
        <br />
        {t("office.missedCall")}
      </p>
      <h2>{t("pg.otherEst")}</h2>
      <ul>
        {dir.map((i) => (
          <li key={i}>
            <strong>{t(`dir.t${i}`)}</strong> — {t(`dir.b${i}`)}
          </li>
        ))}
      </ul>
      <h2>{t("pg.locate")}</h2>
      <ul className="grid sm:grid-cols-2 md:grid-cols-3">
        {offices.map((office) => (
          <li key={office}>{office}</li>
        ))}
      </ul>
    </ContentPage>
  );
}
