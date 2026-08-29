"use client";

import { useState } from "react";
import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { AccessibleCaptcha } from "@/components/ui/captcha";

export default function TrackApplicationPage() {
  const [openForm, setOpenForm] = useState(false);
  const [captchaOk, setCaptchaOk] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: "Member e-Sewa" }, { label: "Pension on Higher Wages" }]}
      title="Pension on Higher Wages"
    >
      <div className="not-prose grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <button
          type="button"
          onClick={() => setOpenForm(true)}
          className="flex min-h-[220px] flex-col justify-between rounded-3xl bg-gradient-to-br from-emerald-50 via-sky-50 to-navy-50 p-8 text-left shadow-card ring-1 ring-navy-100 transition hover:scale-[1.02] hover:shadow-lift"
        >
          <p className="font-display text-2xl font-semibold leading-snug text-navy-900">
            Track application status for Pension on Higher Wages
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800">
            Click Here
            <span className="grid h-8 w-8 place-items-center rounded-full bg-navy-800 text-white">→</span>
          </span>
        </button>

        <aside className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
          <div className="flex items-center gap-2 bg-navy-800 px-5 py-3 text-sm font-semibold text-white">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M10 13a5 5 0 007.07 0l1.41-1.41a5 5 0 00-7.07-7.07L10 5.93" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M14 11a5 5 0 00-7.07 0L5.52 12.41a5 5 0 007.07 7.07L14 18.07" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            Important Links
          </div>
          <ul className="divide-y divide-navy-100">
            <li>
              <Link href="/calculators/pension" className="flex items-start gap-3 px-5 py-4 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                <span className="mt-0.5 text-saffron">☛</span>
                Calculator for estimating due for Pension on Higher Wages
              </Link>
            </li>
            <li>
              <Link href="/faq" className="flex items-start gap-3 px-5 py-4 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy-800 text-[11px] text-white">?</span>
                Frequently Asked Questions — English
              </Link>
            </li>
            <li>
              <Link href="/faq" className="flex items-start gap-3 px-5 py-4 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy-800 text-[11px] text-white">?</span>
                Frequently Asked Questions — Hindi
              </Link>
            </li>
          </ul>
        </aside>
      </div>

      {openForm ? (
        <form
          className="not-prose mt-8 grid max-w-xl gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!captchaOk) return;
            setStatus("Your Pension on Higher Wages application is under process at the regional office.");
          }}
        >
          <label>
            <span className="label">UAN</span>
            <input className="input" inputMode="numeric" placeholder="12-digit UAN" />
          </label>
          <label>
            <span className="label">Application / acknowledgement number</span>
            <input className="input" placeholder="Enter acknowledgement number" />
          </label>
          <AccessibleCaptcha variant="outline" onValidChange={setCaptchaOk} />
          <button type="submit" className="btn-primary w-fit">
            Track status
          </button>
          {status ? <p className="text-sm font-medium text-emerald-800">{status}</p> : null}
        </form>
      ) : null}
    </ContentPage>
  );
}
