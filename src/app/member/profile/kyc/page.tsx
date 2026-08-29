"use client";

import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function KycPage() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  const rows = [
    [t("screens.profile.kyc.aadhaar"), session.profile.aadhaar, session.kyc.aadhaar],
    [t("screens.profile.kyc.pan"), session.profile.pan, session.kyc.pan],
    [t("screens.profile.kyc.bank"), session.profile.accountNumber, session.kyc.bank],
  ];

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: t("member.manageProfile") }, { label: t("member.kyc") }]} />
      <PageHeader title={t("member.kyc")} description={t("screens.profile.kyc.description")} />
      <Surface>
        <div className="space-y-3">
          {rows.map(([label, value, status]) => (
            <div key={label} className="flex items-center justify-between rounded-2xl bg-navy-50 px-4 py-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-navy-600">{label}</p>
                <p className="font-semibold">{value}</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold capitalize text-emerald-800">
                {t(`screens.kyc.${status}`)}
              </span>
            </div>
          ))}
        </div>
      </Surface>
    </div>
  );
}
