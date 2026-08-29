"use client";

import { ClaimForm } from "../claim-form";
import { useT } from "@/lib/i18n/locale-context";

export default function Form10cPage() {
  const t = useT();
  return (
    <ClaimForm
      type="form-10c"
      title={t("screens.claims.pages.form10c.title")}
      description={t("screens.claims.pages.form10c.description")}
      fields={[{ name: "reason", label: t("screens.common.reason"), options: [t("screens.claims.purposes.withdrawalBenefit"), t("screens.claims.purposes.schemeCertificate")] }]}
    />
  );
}
