"use client";

import { ContentPage } from "@/components/layout/content-page";
import { ImportantUpdateBody } from "@/components/services/important-update-modal";

export default function ActivateUanPage() {
  return (
    <ContentPage crumbs={[{ href: "/login", label: "Member e-Sewa" }, { label: "Activate UAN" }]} title="Activate UAN / Direct UAN Allotment">
      <div className="not-prose mx-auto max-w-2xl rounded-2xl border border-navy-100 bg-white px-8 py-7 shadow-card">
        <ImportantUpdateBody />
      </div>
    </ContentPage>
  );
}
