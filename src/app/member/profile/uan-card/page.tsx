"use client";

import Link from "next/link";
import { UanCard } from "@/components/member/uan-card";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function UanCardPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: t("member.profile") }, { label: t("member.uanCard") }]} />
      <PageHeader
        title={t("member.pages.uanCardTitle")}
        description={t("member.pages.uanCardDescription")}
        actions={
          <div className="no-print flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={() => window.print()}>
              {t("screens.passbook.actions.downloadPrint")}
            </button>
            <Link href="/member/profile" className="btn-ghost">
              {t("member.manageProfile")}
            </Link>
          </div>
        }
      />
      <AlertBanner tone="info" title={t("screens.profile.uanCard.bannerTitle")} className="no-print mb-6">
        {t("screens.profile.uanCard.bannerBody")}
      </AlertBanner>
      <UanCard />
    </div>
  );
}
