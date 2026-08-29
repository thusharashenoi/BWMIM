"use client";

import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function KycPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  const rows = [
    { key: "aadhaar", label: t("prof.aadhaar"), value: session.profile.aadhaar, status: session.kyc.aadhaar },
    { key: "pan", label: t("prof.pan"), value: session.profile.pan, status: session.kyc.pan },
    { key: "bank", label: t("member.bank"), value: session.profile.accountNumber, status: session.kyc.bank },
  ] as const;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: t("member.manageProfile") }, { label: t("member.kyc") }]} />
      <PageHeader title={t("member.kyc")} description={t("prof.kycDesc")} />
      <Surface>
        <div className="space-y-3">
          {rows.map((row) => (
            <div key={row.key} className="flex items-center justify-between rounded-2xl bg-navy-50 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-navy-600">{row.label}</p>
                <p className="font-semibold">{row.value}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold capitalize text-emerald-800">
                {t(`status.${row.status}`)}
              </span>
            </div>
          ))}
        </div>
      </Surface>
    </div>
  );
}
