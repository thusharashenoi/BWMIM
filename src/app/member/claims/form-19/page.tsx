"use client";

import { ClaimForm } from "../claim-form";

export default function Form19Page() {
  return (
    <ClaimForm
      type="form-19"
      title="Form 19 — PF final settlement"
      description="Available after leaving employment. PAN is required when total service is under five years."
      fields={[
        { name: "reason", label: "Reason", options: ["Left service", "Retirement", "Permanent disablement"] },
        { name: "dol", label: "Date of leaving", type: "date" },
      ]}
    />
  );
}
