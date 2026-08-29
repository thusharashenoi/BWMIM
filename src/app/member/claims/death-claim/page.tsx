"use client";

import { ClaimForm } from "../claim-form";
import { useT } from "@/lib/i18n/locale-context";

export default function DeathClaimPage() {
  const t = useT();
  return (
    <ClaimForm
      type="death-claim"
      title={t("screens.claims.pages.death.title")}
      description={t("screens.claims.pages.death.description")}
      fields={[
        { name: "deceasedUan", label: t("screens.claims.pages.death.deceasedUan") },
        { name: "relation", label: t("screens.common.relation"), options: [t("screens.claims.relations.spouse"), t("screens.claims.relations.son"), t("screens.claims.relations.daughter"), t("screens.claims.relations.father"), t("screens.claims.relations.mother"), t("screens.claims.relations.nominee")] },
      ]}
    />
  );
}
