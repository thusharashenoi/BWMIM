"use client";

import { ClaimForm } from "../claim-form";
import { useT } from "@/lib/i18n/locale-context";

export default function Form19Page() {
  const t = useT();
  return (
    <ClaimForm
      type="form-19"
      title={t("screens.claims.pages.form19.title")}
      description={t("screens.claims.pages.form19.description")}
      fields={[
        { name: "reason", label: t("screens.common.reason"), options: [t("screens.claims.pages.form19.leftService"), t("screens.claims.purposes.retirement"), t("screens.claims.purposes.disablement")] },
        { name: "dol", label: t("screens.claims.pages.form19.dateOfLeaving"), type: "date" },
      ]}
    />
  );
}
