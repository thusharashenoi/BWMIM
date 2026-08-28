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
        description="Grievances use the same UAN session as Member e-Sewa and Passbook. You do not log in again."
      />
      <AlertBanner tone="success" title="Single login" className="mb-6">
        Signed in as {session.name}. Your UAN is pre-filled on the register form.
      </AlertBanner>
      <EpfigmsDesk />
    </div>
  );
}
