"use client";

import { ClaimForm } from "../claim-form";

export default function Form31Page() {
  return (
    <ClaimForm
      type="form-31"
      title="Form 31 — PF advance"
      description="Part withdrawal for medical treatment, housing, education, marriage or natural calamity."
      fields={[
        {
          name: "purpose",
          label: "Purpose",
          options: ["Medical treatment", "Housing", "Education", "Marriage", "Natural calamity"],
        },
      ]}
    />
  );
}
