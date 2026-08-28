"use client";

import { ClaimForm } from "../claim-form";

export default function Form13Page() {
  return (
    <ClaimForm
      type="form-13"
      title="Form 13 — Transfer"
      description="Transfer an old member ID into the current account. Select the source account above."
      fields={[{ name: "toMember", label: "Destination member ID" }]}
    />
  );
}
