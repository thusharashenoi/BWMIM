"use client";

import { useState } from "react";
import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { AccessibleCaptcha } from "@/components/ui/captcha";
import { useT } from "@/lib/i18n/locale-context";

export default function TrackApplicationPage() {
  const t = useT();
  const [openForm, setOpenForm] = useState(false);
  const [captchaOk, setCaptchaOk] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  return (
    <ContentPage
      crumbs={[{ href: "/login", label: t("nav.memberPortal") }, { label: t("track.crumb") }]}
      title={t("track.title")}
    >
      <div className="not-prose grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <button
          type="button"
          onClick={() => setOpenForm(true)}
          className="flex min-h-[220px] flex-col justify-between rounded-3xl bg-gradient-to-br from-emerald-50 via-sky-50 to-navy-50 p-8 text-left shadow-card ring-1 ring-navy-100 transition hover:scale-[1.02] hover:shadow-lift"
        >
          <p className="font-display text-2xl font-semibold leading-snug text-navy-900">{t("track.card")}</p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-navy-800">
            {t("track.clickHere")}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-navy-800 text-white">→</span>
          </span>
        </button>

        <aside className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
          <div className="flex items-center gap-2 bg-navy-800 px-5 py-3 text-sm font-semibold text-white">
            {t("track.important")}
          </div>
          <ul className="divide-y divide-navy-100">
            <li>
              <Link href="/calculators/pension" className="flex items-start gap-3 px-5 py-4 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                <span className="mt-0.5 text-saffron">☛</span>
                {t("track.calc")}
              </Link>
            </li>
            <li>
              <Link href="/faq" className="flex items-start gap-3 px-5 py-4 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy-800 text-[11px] text-white">?</span>
                {t("track.faqEn")}
              </Link>
            </li>
            <li>
              <Link href="/faq" className="flex items-start gap-3 px-5 py-4 text-sm font-semibold text-navy-800 hover:bg-navy-50">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy-800 text-[11px] text-white">?</span>
                {t("track.faqHi")}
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
            setStatus(t("track.result"));
          }}
        >
          <label>
            <span className="label">UAN</span>
            <input className="input" inputMode="numeric" placeholder={t("login.uanPlaceholder")} />
          </label>
          <label>
            <span className="label">{t("track.ack")}</span>
            <input className="input" placeholder={t("track.ackPh")} />
          </label>
          <AccessibleCaptcha variant="outline" onValidChange={setCaptchaOk} />
          <button type="submit" className="btn-primary w-fit">
            {t("track.submit")}
          </button>
          {status ? <p className="text-sm font-medium text-emerald-800">{status}</p> : null}
        </form>
      ) : null}
    </ContentPage>
  );
}
