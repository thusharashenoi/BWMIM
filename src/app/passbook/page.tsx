"use client";

import Link from "next/link";
import { Suspense } from "react";
import { PublicShell } from "@/components/layout/public-shell";
import { SignInCard } from "@/components/auth/sign-in-card";
import { AlertBanner } from "@/components/ui/alert";
import { useT } from "@/lib/i18n/locale-context";

function PassbookLanding() {
  const t = useT();
  const features = ["pg.f1", "pg.f2", "pg.f3", "pg.f4", "pg.f5", "pg.f6"] as const;

  return (
    <PublicShell>
      <div className="border-b border-navy-100 bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
            {t("brand.orgHi")} · {t("brand.org")}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold md:text-4xl">{t("pg.pbHero")}</h1>
          <p className="mt-3 text-sm text-white/75">{t("pg.pbBalance")}</p>
          <p className="mt-1 text-sm text-white/75">{t("pg.pbHelp")}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <AlertBanner tone="success" title={t("pg.pbSameTitle")}>
            {t("pg.pbSameBody")}
          </AlertBanner>
          <AlertBanner tone="danger" title={t("pg.pbFraudTitle")}>
            {t("pg.pbFraudBody")}
          </AlertBanner>
          <h2 className="font-display text-2xl font-semibold text-navy-950">{t("pg.features")}</h2>
          <ul className="space-y-3">
            {features.map((key) => (
              <li key={key} className="rounded-2xl border border-navy-100 bg-white px-4 py-3 text-sm leading-relaxed text-navy-800">
                {t(key)}
              </li>
            ))}
          </ul>
          <p className="text-sm text-navy-700">{t("pg.sameUan")}</p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-navy-800">
            <Link href="/" className="hover:underline">
              EPFO
            </Link>
            <Link href="/login" className="hover:underline">
              {t("nav.memberPortal")}
            </Link>
            <Link href="/miscellaneous/grievance" className="hover:underline">
              {t("pg.grvPortal")}
            </Link>
          </div>
        </div>
        <Suspense>
          <SignInCard title={t("login.signIn")} defaultNext="/member/passbook" />
        </Suspense>
      </div>
    </PublicShell>
  );
}

export default function PassbookPublicPage() {
  return <PassbookLanding />;
}
