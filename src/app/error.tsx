"use client";

import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { AlertBanner } from "@/components/ui/alert";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT();
  const { session } = useAuth();

  return (
    <PublicShell>
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <AlertBanner tone="danger" title={t("errors.pageTitle")}>
          <p>{t("errors.pageBody")}</p>
          {session ? <p className="mt-2 font-medium">{t("common.sessionKept")}</p> : null}
          {error.digest ? <p className="mt-2 text-xs opacity-70">Reference {error.digest}</p> : null}
        </AlertBanner>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn-primary" onClick={reset}>
            Try again
          </button>
          <Link href={session ? "/member" : "/"} className="btn-ghost">
            {session ? t("common.goDashboard") : t("common.goHome")}
          </Link>
        </div>
      </div>
    </PublicShell>
  );
}
