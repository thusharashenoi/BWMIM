"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export default function ContactProfilePage() {
  const { session, updateProfile } = useAuth();
  const t = useT();
  const [saved, setSaved] = useState(false);
  if (!session) return null;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: t("member.manageProfile") }, { label: t("screens.profile.sections.contact.title") }]} />
      <PageHeader title={t("screens.profile.contact.editTitle")} />
      {saved ? <AlertBanner tone="success" title={t("screens.profile.contact.saved")} className="mb-5" /> : null}
      <Surface>
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            updateProfile({
              mobile: String(data.get("mobile")),
              email: String(data.get("email")),
              address: String(data.get("address")),
              city: String(data.get("city")),
              pincode: String(data.get("pincode")),
            });
            setSaved(true);
          }}
        >
          <label>
            <span className="label">{t("screens.profile.contact.mobile")}</span>
            <input className="input" name="mobile" defaultValue={session.profile.mobile} />
          </label>
          <label>
            <span className="label">{t("screens.profile.contact.email")}</span>
            <input className="input" name="email" type="email" defaultValue={session.profile.email} />
          </label>
          <label>
            <span className="label">{t("screens.common.address")}</span>
            <input className="input" name="address" defaultValue={session.profile.address} />
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <label>
              <span className="label">{t("screens.profile.contact.city")}</span>
              <input className="input" name="city" defaultValue={session.profile.city} />
            </label>
            <label>
              <span className="label">{t("screens.profile.contact.pinCode")}</span>
              <input className="input" name="pincode" defaultValue={session.profile.pincode} />
            </label>
          </div>
          <button type="submit" className="btn-primary w-fit">
            {t("screens.profile.contact.save")}
          </button>
        </form>
      </Surface>
    </div>
  );
}
