"use client";

import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";

export default function TrackApplicationPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/login", label: "Member e-Sewa" }, { label: "Track Application Status" }]}
      title="Track Application Status"
      description="Check the progress of your Pension on Higher Wages application."
    >
      <AlertBanner tone="info" title="Pension on Higher Wages">
        Enter the acknowledgement / application number generated when you applied for pension on higher wages.
      </AlertBanner>
      <form className="mt-6 grid max-w-lg gap-4">
        <label>
          <span className="label">UAN (pasting allowed)</span>
          <input className="input" inputMode="numeric" />
        </label>
        <label>
          <span className="label">Application / acknowledgement number</span>
          <input className="input" />
        </label>
        <button type="button" className="btn-primary w-fit">
          Track status
        </button>
      </form>
    </ContentPage>
  );
}
