"use client";

import { ClaimForm } from "../claim-form";
import { useT } from "@/lib/i18n/locale-context";

export default function Form13Page() {
  const t = useT();
  return (
    <ClaimForm
      type="form-13"
      title={t("screens.claims.pages.form13.title")}
      description={t("screens.claims.pages.form13.description")}
      fields={[{ name: "toMember", label: t("screens.claims.pages.form13.destinationMemberId") }]}
    />
  );
}
