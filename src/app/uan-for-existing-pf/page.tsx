"use client";

import { useState } from "react";
import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { AccessibleCaptcha } from "@/components/ui/captcha";
import { useT } from "@/lib/i18n/locale-context";
import { DEMO_UAN } from "@/lib/data/mock-member";

export default function UanForExistingPfPage() {
  const t = useT();
  const [step, setStep] = useState(0);
  const [mobile, setMobile] = useState("");
  const [captchaOk, setCaptchaOk] = useState(false);
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [memberId, setMemberId] = useState("");
  const steps = [t("existing.s1"), t("existing.s2"), t("existing.s3")];

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: t("nav.memberPortal") }, { label: t("existing.crumb") }]}
      title={t("existing.title")}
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
          <h2 className="font-semibold text-amber-900">{t("existing.title")}</h2>
          <Link href="/login" className="text-sm font-semibold text-navy-800 hover:underline">
            {t("form.home")}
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
              <span className="label">{t("existing.mobile")}</span>
              <input
                className="input"
                inputMode="numeric"
                placeholder={t("existing.mobilePh")}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
              />
            </label>
            <AccessibleCaptcha variant="outline" onValidChange={setCaptchaOk} />
            <div className="flex justify-center gap-3">
              <button type="submit" className="btn-primary">
                {t("existing.getOtp")}
              </button>
              <button
                type="button"
                className="btn-accent"
                onClick={() => {
                  setMobile("");
                  setCaptchaOk(false);
                }}
              >
                {t("login.reset")}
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
              <span className="label">{t("existing.otpTo", { mobile })}</span>
              <input
                className="input"
                inputMode="numeric"
                placeholder={t("existing.otpPh")}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              />
            </label>
            <label>
              <span className="label">{t("existing.name")}</span>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              <span className="label">{t("existing.pfId")}</span>
              <input className="input" value={memberId} onChange={(e) => setMemberId(e.target.value)} />
            </label>
            <div className="flex justify-center gap-3">
              <button type="submit" className="btn-primary">
                {t("common.continue")}
              </button>
              <button type="button" className="btn-ghost" onClick={() => setStep(0)}>
                {t("member.back")}
              </button>
            </div>
          </form>
        ) : null}

        {step === 2 ? (
          <div className="mx-auto max-w-md text-center">
            <p className="text-lg font-semibold text-navy-950">{t("existing.done")}</p>
            <p className="mt-3 text-sm text-navy-700">{t("existing.doneBody", { uan: DEMO_UAN })}</p>
            <Link href="/login" className="btn-primary mt-6">
              {t("existing.goSignIn")}
            </Link>
          </div>
        ) : null}
      </div>
    </ContentPage>
  );
}
