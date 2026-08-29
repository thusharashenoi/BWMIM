"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function BankProfilePage() {
  const { session, updateProfile } = useAuth();
  const t = useT();
  const [saved, setSaved] = useState(false);
  if (!session) return null;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: t("member.manageProfile") }, { label: t("prof.bank") }]} />
      <PageHeader title={t("prof.editBank")} description={t("prof.bankStay")} />
      {saved ? <AlertBanner tone="success" title={t("prof.bankSaved")} className="mb-5" /> : null}
      <Surface>
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            updateProfile({
              bankName: String(data.get("bankName")),
              accountNumber: String(data.get("accountNumber")),
              ifsc: String(data.get("ifsc")),
            });
            setSaved(true);
          }}
        >
          <label>
            <span className="label">{t("prof.bankName")}</span>
            <input className="input" name="bankName" defaultValue={session.profile.bankName} />
          </label>
          <label>
            <span className="label">{t("prof.account")}</span>
            <input className="input" name="accountNumber" defaultValue={session.profile.accountNumber} />
          </label>
          <label>
            <span className="label">{t("prof.ifsc")}</span>
            <input className="input" name="ifsc" defaultValue={session.profile.ifsc} />
          </label>
          <button type="submit" className="btn-primary w-fit">
            {t("prof.saveBank")}
          </button>
        </form>
      </Surface>
    </div>
  );
}
