"use client";

import { ContentPage } from "@/components/layout/content-page";
import { ImportantUpdateBody } from "@/components/services/important-update-modal";
import { useT } from "@/lib/i18n/locale-context";

export default function ActivateUanPage() {
  const t = useT();
  return (
    <ContentPage
      crumbs={[{ href: "/login", label: t("nav.memberPortal") }, { label: t("tiles.activateTitle") }]}
      title={`${t("tiles.activateTitle")} / ${t("tiles.allotTitle")}`}
    >
      <div className="not-prose mx-auto max-w-2xl rounded-2xl border border-navy-100 bg-white px-8 py-7 shadow-card">
        <ImportantUpdateBody />
      </div>
    </ContentPage>
  );
}
