"use client";

import { useState } from "react";
import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { AccessibleCaptcha } from "@/components/ui/captcha";
import { AlertBanner } from "@/components/ui/alert";

export default function DeathClaimNomineePage() {
  const [captchaOk, setCaptchaOk] = useState(false);
  const [consent, setConsent] = useState(false);
  const [hideAadhaar, setHideAadhaar] = useState(true);
  const [aadhaar, setAadhaar] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: "Beneficiary Login" }, { label: "Death claim by nominee" }]}
      title="Nominee Login Form for Death Claims"
    >
      <div className="not-prose grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form
          className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card"
          onSubmit={(e) => {
            e.preventDefault();
            if (captchaOk && consent) setSubmitted(true);
          }}
        >
          <div className="mb-6 flex items-center justify-between border-b border-amber-700/40 pb-3">
            <h2 className="font-semibold text-amber-900">Nominee Login Form for Death Claims</h2>
            <Link href="/login" className="text-sm font-semibold text-navy-800 hover:underline">
              Home
            </Link>
          </div>
          <div className="grid gap-4">
            <label>
              <span className="label">
                UAN <span className="text-rose-600">*</span>
              </span>
              <input className="input" inputMode="numeric" placeholder="Enter UAN of Member" />
            </label>
            <label>
              <span className="label">
                Aadhaar of the beneficiary <span className="text-rose-600">*</span>
              </span>
              <span className="relative block">
                <input
                  className="input pr-10"
                  type={hideAadhaar ? "password" : "text"}
                  inputMode="numeric"
                  placeholder="Enter Aadhaar of Beneficiary"
                  value={aadhaar}
                  onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, "").slice(0, 12))}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-navy-700"
                  onClick={() => setHideAadhaar((v) => !v)}
                >
                  {hideAadhaar ? "Show" : "Hide"}
                </button>
              </span>
            </label>
            <label>
              <span className="label">
                Name of the beneficiary <span className="text-rose-600">*</span>
              </span>
              <input className="input" placeholder="Enter Name of Beneficiary" />
            </label>
            <label>
              <span className="label">
                Date of Birth of the beneficiary <span className="text-rose-600">*</span>
              </span>
              <input className="input" type="date" />
            </label>
            <AccessibleCaptcha variant="outline" onValidChange={setCaptchaOk} />
            <label className="flex items-start gap-3 rounded-2xl bg-navy-50 px-4 py-3 text-sm text-navy-800">
              <input
                type="checkbox"
                className="mt-1"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              <span>
                I consent to Aadhaar-based authentication for filing this death claim as nominee / family member. The
                details entered must match EPFO records.
              </span>
            </label>
            <button type="submit" className="btn-primary w-fit">
              Continue
            </button>
            {submitted ? (
              <AlertBanner tone="success" title="Details accepted">
                Your nominee login details have been captured. Keep the death certificate, bank proof and date-of-birth
                proof ready as PDF (max 2 MB).
              </AlertBanner>
            ) : null}
          </div>
        </form>

        <aside className="rounded-2xl border border-navy-200 bg-navy-50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wide text-navy-900 underline">Instructions</h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-navy-800">
            <li>Information must match EPFO records of the deceased member and the nominee.</li>
            <li>A valid mobile number linked to the beneficiary Aadhaar is required for OTP.</li>
            <li>Keep bank account details ready for credit of the claim amount.</li>
            <li>Required documents: death certificate, bank proof, and date-of-birth proof.</li>
            <li>Uploads must be PDF only, maximum 2 MB, with no spaces in the file name.</li>
          </ol>
        </aside>
      </div>
    </ContentPage>
  );
}
