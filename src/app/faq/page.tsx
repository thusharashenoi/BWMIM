"use client";

import { ContentPage } from "@/components/layout/content-page";
import { useT } from "@/lib/i18n/locale-context";

const faqItems = [1, 2, 3, 4, 5] as const;

export default function FaqPage() {
  const t = useT();

  return (
    <ContentPage
      crumbs={[{ label: t("nav.faq") }]}
      title={t("faq.title")}
      description={t("faq.description")}
    >
      {faqItems.map((i) => (
        <div key={i}>
          <h2>{t(`faq.q${i}`)}</h2>
          <p>{t(`faq.a${i}`)}</p>
        </div>
      ))}
    </ContentPage>
  );
}
