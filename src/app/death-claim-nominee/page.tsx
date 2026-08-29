"use client";

import { useState } from "react";
import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { AccessibleCaptcha } from "@/components/ui/captcha";
import { AlertBanner } from "@/components/ui/alert";
import { useT } from "@/lib/i18n/locale-context";

export default function DeathClaimNomineePage() {
  const t = useT();
  const [captchaOk, setCaptchaOk] = useState(false);
  const [consent, setConsent] = useState(false);
  const [hideAadhaar, setHideAadhaar] = useState(true);
  const [aadhaar, setAadhaar] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: t("death.crumbLogin") }, { label: t("death.crumb") }]}
      title={t("death.title")}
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
            <h2 className="font-semibold text-amber-900">{t("death.title")}</h2>
            <Link href="/login" className="text-sm font-semibold text-navy-800 hover:underline">
              {t("form.home")}
            </Link>
          </div>
          <div className="grid gap-4">
            <label>
              <span className="label">
                UAN <span className="text-rose-600">*</span>
              </span>
              <input className="input" inputMode="numeric" placeholder={t("death.uanPh")} />
            </label>
            <label>
              <span className="label">
                {t("death.aadhaar")} <span className="text-rose-600">*</span>
              </span>
              <span className="relative block">
                <input
                  className="input pr-10"
                  type={hideAadhaar ? "password" : "text"}
                  inputMode="numeric"
                  placeholder={t("death.aadhaarPh")}
                  value={aadhaar}
                  onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, "").slice(0, 12))}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-navy-700"
                  onClick={() => setHideAadhaar((v) => !v)}
                >
                  {hideAadhaar ? t("form.show") : t("form.hide")}
                </button>
              </span>
            </label>
            <label>
              <span className="label">
                {t("death.name")} <span className="text-rose-600">*</span>
              </span>
              <input className="input" placeholder={t("death.namePh")} />
            </label>
            <label>
              <span className="label">
                {t("death.dob")} <span className="text-rose-600">*</span>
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
              <span>{t("death.consent")}</span>
            </label>
            <button type="submit" className="btn-primary w-fit">
              {t("common.continue")}
            </button>
            {submitted ? (
              <AlertBanner tone="success" title={t("death.accepted")}>
                {t("death.acceptedBody")}
              </AlertBanner>
            ) : null}
          </div>
        </form>

        <aside className="rounded-2xl border border-navy-200 bg-navy-50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wide text-navy-900 underline">{t("form.instructions")}</h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-navy-800">
            <li>{t("death.i1")}</li>
            <li>{t("death.i2")}</li>
            <li>{t("death.i3")}</li>
            <li>{t("death.i4")}</li>
            <li>{t("death.i5")}</li>
          </ol>
        </aside>
      </div>
    </ContentPage>
  );
}
