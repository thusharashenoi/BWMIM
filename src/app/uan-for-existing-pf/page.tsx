"use client";

import { useState } from "react";
import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { AccessibleCaptcha } from "@/components/ui/captcha";

const steps = ["Verify mobile", "Member details", "UAN allotment / linking"];

export default function UanForExistingPfPage() {
  const [step, setStep] = useState(0);
  const [mobile, setMobile] = useState("");
  const [captchaOk, setCaptchaOk] = useState(false);
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [memberId, setMemberId] = useState("");

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: "Member e-Sewa" }, { label: "UAN for Existing PF" }]}
      title="UAN Allotment For Existing PF Account"
    >
      <ol className="not-prose relative mb-10 flex items-start justify-between gap-2">
        <span className="absolute left-[16%] right-[16%] top-5 h-px bg-navy-200" aria-hidden />
        {steps.map((label, index) => (
          <li key={label} className="relative z-10 flex flex-1 flex-col items-center text-center">
            <span
              className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold ring-4 ring-white ${
                index <= step ? "bg-navy-800 text-white" : "bg-navy-100 text-navy-600"
              }`}
            >
              {index + 1}
            </span>
            <span className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-navy-700">{label}</span>
          </li>
        ))}
      </ol>

      <div className="not-prose rounded-2xl border border-navy-100 bg-white p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between border-b border-amber-700/40 pb-3">
          <h2 className="font-semibold text-amber-900">UAN Allotment For Existing PF Account</h2>
          <Link href="/login" className="text-sm font-semibold text-navy-800 hover:underline">
            Home
          </Link>
        </div>

        {step === 0 ? (
          <form
            className="mx-auto grid max-w-md gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (mobile.length === 10 && captchaOk) setStep(1);
            }}
          >
            <label>
              <span className="label">Aadhaar Linked Mobile</span>
              <input
                className="input"
                inputMode="numeric"
                placeholder="Enter Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
              />
            </label>
            <AccessibleCaptcha variant="outline" onValidChange={setCaptchaOk} />
            <div className="flex justify-center gap-3">
              <button type="submit" className="btn-primary">
                Get OTP
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.7" />
                  <path d="M11 17h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
              <button
                type="button"
                className="btn-accent"
                onClick={() => {
                  setMobile("");
                  setCaptchaOk(false);
                }}
              >
                Reset
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M4 12a8 8 0 101.6-4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M4 5v4h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </form>
        ) : null}

        {step === 1 ? (
          <form
            className="mx-auto grid max-w-md gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (otp.length >= 4) setStep(2);
            }}
          >
            <label>
              <span className="label">OTP sent to {mobile}</span>
              <input
                className="input"
                inputMode="numeric"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              />
            </label>
            <label>
              <span className="label">Name as in PF records</span>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              <span className="label">PF / member ID</span>
              <input className="input" value={memberId} onChange={(e) => setMemberId(e.target.value)} />
            </label>
            <div className="flex justify-center gap-3">
              <button type="submit" className="btn-primary">
                Continue
              </button>
              <button type="button" className="btn-ghost" onClick={() => setStep(0)}>
                Back
              </button>
            </div>
          </form>
        ) : null}

        {step === 2 ? (
          <div className="mx-auto max-w-md text-center">
            <p className="text-lg font-semibold text-navy-950">UAN allotted and linked</p>
            <p className="mt-3 text-sm text-navy-700">
              Your Universal Account Number is <strong>100012345678</strong>. Use it to sign in to Member e-Sewa,
              Passbook and grievances.
            </p>
            <Link href="/login" className="btn-primary mt-6">
              Go to sign in
            </Link>
          </div>
        ) : null}
      </div>
    </ContentPage>
  );
}
