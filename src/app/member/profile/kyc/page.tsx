"use client";

import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";

export default function KycPage() {
  const { session } = useAuth();
  if (!session) return null;

  const rows = [
    ["Aadhaar", session.profile.aadhaar, session.kyc.aadhaar],
    ["PAN", session.profile.pan, session.kyc.pan],
    ["Bank", session.profile.accountNumber, session.kyc.bank],
  ];

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: "Manage" }, { label: "KYC" }]} />
      <PageHeader title="KYC" description="Seeding status for Aadhaar, PAN and bank. Bank number edits live on the bank page." />
      <Surface>
        <div className="space-y-3">
          {rows.map(([label, value, status]) => (
            <div key={label} className="flex items-center justify-between rounded-2xl bg-navy-50 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-navy-600">{label}</p>
                <p className="font-semibold">{value}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold capitalize text-emerald-800">
                {status}
              </span>
            </div>
          ))}
        </div>
      </Surface>
    </div>
  );
}
