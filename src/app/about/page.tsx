"use client";

import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

const visionKeys = ["official.vision1", "official.vision2", "official.vision3", "official.vision4", "official.vision5", "official.vision6"] as const;
const schemeKeys = [
  ["official.schemeEpf", "official.schemeEpfBody"],
  ["official.schemeEps", "official.schemeEpsBody"],
  ["official.schemeEdli", "official.schemeEdliBody"],
] as const;

export default function AboutPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ label: t("nav.about") }]}
      title={t("pg.aboutTitle")}
      description={t("brand.ministry")}
    >
      <p>{t("official.aboutLead")}</p>
      <p>{t("official.aboutHistory")}</p>
      <p>{t("official.aboutCbt")}</p>
      <p>{t("official.schemesIntro")}</p>
      <p>{t("official.training")}</p>

      <h2>{t("home.mission")}</h2>
      <p>{t("official.mission")}</p>

      <h2>{t("home.vision")}</h2>
      <p>{t("home.visionIntro")}</p>
      <ul>
        {visionKeys.map((key) => (
          <li key={key}>{t(key)}</li>
        ))}
      </ul>

      <h2>{t("home.schemes")}</h2>
      {schemeKeys.map(([nameKey, bodyKey]) => (
        <div key={nameKey}>
          <h2>{t(nameKey)}</h2>
          <p>{t(bodyKey)}</p>
        </div>
      ))}
    </ContentPage>
  );
}
