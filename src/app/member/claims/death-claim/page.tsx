"use client";

import { ClaimForm } from "../claim-form";

export default function DeathClaimPage() {
  return (
    <ClaimForm
      type="death-claim"
      title="Death claim by nominee"
      description="PF, pension and EDLI for family or nominee. Separate from the member's own claims."
      fields={[
        { name: "deceasedUan", label: "Deceased member UAN" },
        { name: "relation", label: "Relationship", options: ["Spouse", "Son", "Daughter", "Father", "Mother", "Nominee"] },
      ]}
    />
  );
}
