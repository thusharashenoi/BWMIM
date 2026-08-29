"use client";

import { useState } from "react";
import { ContentPage } from "@/components/layout/content-page";
import { AccessibleCaptcha } from "@/components/ui/captcha";
import { AlertBanner } from "@/components/ui/alert";
import { DEMO_UAN } from "@/lib/data/mock-member";
import { useT } from "@/lib/i18n/locale-context";

export default function KnowUanPage() {
  const t = useT();
  const [aadhaar, setAadhaar] = useState("");
  const [captchaOk, setCaptchaOk] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: t("nav.memberPortal") }, { label: t("know.crumb") }]}
      title={t("know.title")}
      description={t("know.description")}
    >
      <div className="not-prose grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form
          className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card"
          onSubmit={(e) => {
            e.preventDefault();
            if (aadhaar.length === 12 && captchaOk) setResult(DEMO_UAN);
          }}
        >
          <h2 className="mb-6 border-b border-amber-700/40 pb-3 font-semibold text-amber-900">{t("know.retrieve")}</h2>
          <div className="grid gap-4">
            <label>
              <span className="label">
                {t("know.aadhaar")} <span className="text-rose-600">*</span>
              </span>
              <input
                className="input"
                inputMode="numeric"
                placeholder={t("know.aadhaarPh")}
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
                {t("know.name")} <span className="text-rose-600">*</span>
              </span>
              <input className="input" placeholder={t("know.namePh")} />
            </label>
            <AccessibleCaptcha variant="outline" onValidChange={setCaptchaOk} />
            <button type="submit" className="btn-primary w-fit">
              {t("know.retrieve")}
            </button>
            {result ? (
              <AlertBanner tone="success" title={t("know.found")}>
                {t("know.foundBody", { uan: result })}
              </AlertBanner>
            ) : null}
          </div>
        </form>

        <aside className="rounded-2xl border border-navy-200 bg-navy-50 p-6">
          <h3 className="text-sm font-bold uppercase tracking-wide text-navy-900 underline">{t("form.instructions")}</h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-navy-800">
            <li>{t("know.i1")}</li>
            <li>{t("know.i2")}</li>
            <li>{t("know.i3")}</li>
            <li>{t("know.i4")}</li>
          </ol>
        </aside>
      </div>
    </ContentPage>
  );
}
