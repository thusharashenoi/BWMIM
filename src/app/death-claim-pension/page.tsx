"use client";

import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";

export default function DeathClaimPensionPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/login", label: "Member e-Sewa" }, { label: "Death claim — pension" }]}
      title="Death Claim filing by Nominee (Pension)"
      description="Pension claim filing by family or nominee in case of a member's demise."
    >
      <AlertBanner tone="info" title="Pension to family">
        Use this for a monthly pension claim after the member&apos;s death. A separate form is used for PF and EDLI claims.
      </AlertBanner>
      <form className="mt-6 grid max-w-lg gap-4">
        <label>
          <span className="label">Deceased member UAN</span>
          <input className="input" inputMode="numeric" />
        </label>
        <label>
          <span className="label">Applicant name</span>
          <input className="input" />
        </label>
        <label>
          <span className="label">Relationship</span>
          <select className="input">
            <option>Widow / widower</option>
            <option>Son</option>
            <option>Daughter</option>
            <option>Nominee</option>
          </select>
        </label>
        <button type="button" className="btn-primary w-fit">
          Start pension claim
        </button>
      </form>
    </ContentPage>
  );
}
