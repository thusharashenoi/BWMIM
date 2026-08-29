"use client";

import { useState } from "react";
import { ContentPage } from "@/components/layout/content-page";
import { AccessibleCaptcha } from "@/components/ui/captcha";
import { AlertBanner } from "@/components/ui/alert";
import { DEMO_UAN } from "@/lib/data/mock-member";

export default function KnowUanPage() {
  const [aadhaar, setAadhaar] = useState("");
  const [captchaOk, setCaptchaOk] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: "Member e-Sewa" }, { label: "Know your UAN" }]}
      title="Know your UAN"
      description="Retrieve your Universal Account Number using Aadhaar-linked details. The UAN remains the same throughout your career."
    >
      <div className="not-prose grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form
          className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card"
          onSubmit={(e) => {
            e.preventDefault();
            if (aadhaar.length === 12 && captchaOk) setResult(DEMO_UAN);
          }}
        >
          <h2 className="mb-6 border-b border-amber-700/40 pb-3 font-semibold text-amber-900">
            Retrieve UAN
          </h2>
          <div className="grid gap-4">
            <label>
              <span className="label">
                Aadhaar number <span className="text-rose-600">*</span>
              </span>
              <input
                className="input"
                inputMode="numeric"
                placeholder="Enter 12-digit Aadhaar"
                value={aadhaar}
                onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, "").slice(0, 12))}
                onPaste={(e) => {
                  e.preventDefault();
                  setAadhaar(e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 12));
                }}
              />
            </label>
            <label>
              <span className="label">
                Name as on Aadhaar <span className="text-rose-600">*</span>
              </span>
              <input className="input" placeholder="Enter name as on Aadhaar" />
            </label>
            <AccessibleCaptcha variant="outline" onValidChange={setCaptchaOk} />
            <button type="submit" className="btn-primary w-fit">
              Retrieve UAN
            </button>
            {result ? (
              <AlertBanner tone="success" title="UAN found">
                Your UAN is <strong>{result}</strong>. You can paste this on the sign-in screen.
              </AlertBanner>
            ) : null}
          </div>
        </form>

        <aside className="rounded-2xl border border-navy-200 bg-navy-50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wide text-navy-900 underline">Instructions</h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-navy-800">
            <li>Enter the Aadhaar number that is already seeded against your UAN.</li>
            <li>The name must match Aadhaar records exactly, including spelling.</li>
            <li>Complete the Google verification before submitting.</li>
            <li>If no UAN is found, ask your employer to generate one, or use Direct UAN Allotment on UMANG.</li>
          </ol>
        </aside>
      </div>
    </ContentPage>
  );
}
