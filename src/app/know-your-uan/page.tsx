"use client";

import { useState } from "react";
import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";
import { DEMO_UAN } from "@/lib/data/mock-member";

export default function KnowUanPage() {
  const [aadhaar, setAadhaar] = useState("");
  const [result, setResult] = useState<string | null>(null);

  return (
    <ContentPage
      crumbs={[{ label: "Know your UAN" }]}
      title="Know your UAN"
      description="Retrieve your Universal Account Number using Aadhaar-linked details. The UAN remains the same throughout your career."
    >
      <form
        className="grid max-w-lg gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          setResult(DEMO_UAN);
        }}
      >
        <label>
          <span className="label">Aadhaar number</span>
          <input
            className="input"
            inputMode="numeric"
            value={aadhaar}
            onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, "").slice(0, 12))}
            onPaste={(e) => {
              e.preventDefault();
              setAadhaar(e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 12));
            }}
          />
        </label>
        <label>
          <span className="label">Name as on Aadhaar</span>
          <input className="input" />
        </label>
        <button type="submit" className="btn-primary w-fit">
          Retrieve UAN
        </button>
      </form>
      {result ? (
        <AlertBanner tone="success" title="UAN found" className="mt-6">
          Your UAN is <strong>{result}</strong>. You can paste this on the sign-in screen. SMS EPFOHO {result} to
          7738299899 for balance enquiry.
        </AlertBanner>
      ) : null}
    </ContentPage>
  );
}
