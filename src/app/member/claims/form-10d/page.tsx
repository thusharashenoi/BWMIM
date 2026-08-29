"use client";

import { ClaimForm } from "../claim-form";
import { useT } from "@/lib/i18n/locale-context";

export default function Form10dPage() {
  const t = useT();
  return (
    <ClaimForm
      type="form-10d"
      title={t("screens.claims.pages.form10d.title")}
      description={t("screens.claims.pages.form10d.description")}
      fields={[{ name: "ppoBank", label: t("screens.claims.pages.form10d.pensionBank") }]}
    />
  );
}
