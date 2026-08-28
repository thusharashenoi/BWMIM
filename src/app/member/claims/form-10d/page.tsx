"use client";

import { ClaimForm } from "../claim-form";

export default function Form10dPage() {
  return (
    <ClaimForm
      type="form-10d"
      title="Form 10D — Monthly pension"
      description="Monthly pension after 10 or more years of pensionable service."
      fields={[{ name: "ppoBank", label: "Pension disbursing bank" }]}
    />
  );
}
