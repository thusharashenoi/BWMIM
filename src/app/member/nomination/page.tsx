"use client";

import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";

export default function NominationPage() {
  const { session } = useAuth();
  if (!session) return null;
  const total = session.nominees.reduce((sum, n) => sum + n.share, 0);

  return (
    <div>
      <PageHeader
        title="e-Nomination"
        description="Filing of nominations is mandatory under the EPF Scheme. Update during service."
      />
      <AlertBanner tone={total === 100 ? "success" : "warning"} title={total === 100 ? "Shares add up to 100%" : "Shares must total 100%"} className="mb-6">
        Aadhaar OTP e-sign is the production step. This base view lets Person B attach that flow.
      </AlertBanner>
      <Surface>
        <div className="space-y-3">
          {session.nominees.map((n) => (
            <div key={n.id} className="flex items-center justify-between rounded-2xl bg-navy-50 px-4 py-3">
              <div>
                <p className="font-semibold">{n.name}</p>
                <p className="text-sm text-navy-700">
                  {n.relation} · DOB {n.dob}
                </p>
              </div>
              <p className="font-display text-2xl">{n.share}%</p>
            </div>
          ))}
        </div>
        <button type="button" className="btn-primary mt-6">
          Add or edit nominee
        </button>
      </Surface>
    </div>
  );
}
