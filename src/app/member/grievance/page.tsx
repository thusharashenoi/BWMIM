"use client";

import { EpfigmsDesk } from "@/components/grievance/epfigms-desk";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function MemberGrievancePage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  return (
    <div>
      <PageHeader
        title={`${t("member.pages.grievanceTitle")} · EPFiGMS`}
        description={t("screens.grievance.description")}
      />
      <AlertBanner tone="success" title={t("screens.grievance.singleLogin")} className="mb-6">
        {t("screens.grievance.signedInAs", { name: session.name })}
      </AlertBanner>
      <EpfigmsDesk />
    </div>
  );
}
