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
            {t("screens.passbookLite.openFull")}
          </Link>
        }
      />
      <AlertBanner tone="info" title={t("screens.passbookLite.banner.title")} className="mb-6">
        {t("screens.passbookLite.banner.body")}
      </AlertBanner>
      <PassbookLitePanel />
    </div>
  );
}
