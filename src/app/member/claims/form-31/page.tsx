"use client";

import { ClaimForm } from "../claim-form";
import { useT } from "@/lib/i18n/locale-context";

export default function Form31Page() {
  const t = useT();
  return (
    <ClaimForm
      type="form-31"
      title={t("screens.claims.pages.form31.title")}
      description={t("screens.claims.pages.form31.description")}
      fields={[
        {
          name: "purpose",
          label: t("screens.common.purpose"),
          options: [t("screens.claims.purposes.medicalTreatment"), t("screens.claims.purposes.housing"), t("screens.claims.purposes.education"), t("screens.claims.purposes.marriage"), t("screens.claims.purposes.naturalCalamity")],
        },
      ]}
    />
  );
}
