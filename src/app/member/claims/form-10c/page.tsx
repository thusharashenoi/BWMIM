"use client";

import { ClaimForm } from "../claim-form";

export default function Form10cPage() {
  return (
    <ClaimForm
      type="form-10c"
      title="Form 10C — Pension withdrawal benefit"
      description="Use when pensionable service is less than 10 years. For 10+ years use Form 10D."
      fields={[{ name: "reason", label: "Reason", options: ["Withdrawal benefit", "Scheme certificate"] }]}
    />
  );
}
