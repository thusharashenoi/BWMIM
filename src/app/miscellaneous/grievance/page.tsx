"use client";

import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { SessionHub } from "@/components/auth/session-hub";
import { EpfigmsDesk } from "@/components/grievance/epfigms-desk";
import { AlertBanner } from "@/components/ui/alert";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function EpfigmsPublicPage() {
  const { session } = useAuth();
  const t = useT();

  return (
    <PublicShell>
      <div className="border-b border-navy-100 bg-navy-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">{t("pg.epfigmsTitle")}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold">EPFiGMS</h1>
          <p className="mt-2 text-sm text-white/70">{t("pg.epfigmsOneLogin")}</p>
        </div>
      </div>
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6">
        {session ? (
          <SessionHub />
        ) : (
          <AlertBanner tone="info" title={t("pg.alreadyUan")}>
            <Link href="/login?next=/member/grievance" className="font-semibold underline">
              {t("pg.signInOnce")}
            </Link>{" "}
            {t("pg.signInOnceBody")}
          </AlertBanner>
        )}
        <EpfigmsDesk />
      </div>
    </PublicShell>
  );
}
