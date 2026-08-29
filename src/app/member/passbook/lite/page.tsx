"use client";

import Link from "next/link";
import { PassbookLitePanel } from "@/components/member/passbook-lite-panel";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function PassbookLitePage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/passbook", label: t("member.passbook") }, { label: t("member.passbookLite") }]} />
      <PageHeader
        title={t("member.pages.passbookLiteTitle")}
        description={t("member.pages.passbookLiteDescription")}
        actions={
          <Link href="/member/passbook" className="btn-primary">
            Open full passbook
          </Link>
        }
      />
      <AlertBanner tone="info" title="How this differs from Passbook" className="mb-6">
        Passbook Lite is a recent snapshot only — typically the last six posted wage months for the member ID you select.
        It does not replace the full ledger or archived employment history.
      </AlertBanner>
      <PassbookLitePanel />
    </div>
  );
}
