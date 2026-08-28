"use client";

import { EpfigmsDesk } from "@/components/grievance/epfigms-desk";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";

export default function MemberGrievancePage() {
  const { session } = useAuth();
  if (!session) return null;

  return (
    <div>
      <PageHeader
        title="EPFiGMS"
        description="Grievances use the same UAN session as Member e-Sewa and Passbook. You do not log in again."
      />
      <AlertBanner tone="success" title="Single login" className="mb-6">
        Signed in as {session.name}. Your UAN is pre-filled on the register form.
      </AlertBanner>
      <EpfigmsDesk uan={session.uan} />
    </div>
  );
}
