"use client";

import { MemberIdSelect, useSelectedAccount } from "@/components/member/member-id-select";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { formatInr } from "@/lib/utils";

export default function MemberIdPage() {
  const { session } = useAuth();
  const selected = useSelectedAccount();
  if (!session || !selected) return null;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: "Manage" }, { label: "Member IDs" }]} />
      <PageHeader
        title="Select member ID"
        description="This service is available. Switching IDs updates passbook, claims and balances immediately."
      />
      <AlertBanner tone="success" title="Service available" className="mb-5">
        {session.accounts.length} member IDs are linked to UAN {session.uan}.
      </AlertBanner>
      <Surface>
        <MemberIdSelect />
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {session.accounts.map((account) => (
            <article
              key={account.memberId}
              className={`rounded-2xl border px-4 py-3 ${
                account.memberId === selected.memberId ? "border-navy-700 bg-navy-50" : "border-navy-100"
              }`}
            >
              <p className="text-xs uppercase tracking-wider text-navy-600">
                {account.isCurrent ? "Current" : "Previous"} · {account.establishmentCode}
              </p>
              <p className="font-semibold">{account.establishmentName}</p>
              <p className="mt-1 font-mono text-xs">{account.memberId}</p>
              <p className="mt-2 text-sm text-navy-700">
                {account.dateOfJoining}
                {account.dateOfExit ? ` – ${account.dateOfExit}` : " – present"}
              </p>
              <p className="mt-2 font-display text-xl">{formatInr(account.employeeShare + account.employerShare + account.interest)}</p>
            </article>
          ))}
        </div>
      </Surface>
    </div>
  );
}
