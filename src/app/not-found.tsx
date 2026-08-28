"use client";

import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function NotFound() {
  const t = useT();
  const { session } = useAuth();

  return (
    <PublicShell>
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-navy-700">404</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-navy-950">{t("errors.notFound")}</h1>
        <p className="mt-3 text-navy-800/80">{t("errors.notFoundBody")}</p>
        {session ? <p className="mt-3 text-sm font-medium text-india-green">{t("common.sessionKept")}</p> : null}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            {t("common.goHome")}
          </Link>
          {session ? (
            <Link href="/member" className="btn-ghost">
              {t("common.goDashboard")}
            </Link>
          ) : null}
        </div>
      </div>
    </PublicShell>
  );
}
