"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { indianStates } from "@/lib/data/mock-member";
import { useT } from "@/lib/i18n/locale-context";

export default function PersonalProfilePage() {
  const { session, updateProfile } = useAuth();
  const t = useT();
  const [saved, setSaved] = useState(false);
  if (!session) return null;
  const p = session.profile;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: t("member.manageProfile") }, { label: t("prof.personal") }]} />
      <PageHeader title={t("prof.editPersonal")} description={t("prof.personalSaveHere")} />
      {saved ? (
        <AlertBanner tone="success" title={t("common.saved")} className="mb-5">
          {t("prof.savedUan", { uan: session.uan })}
        </AlertBanner>
      ) : null}
      <Surface>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            updateProfile({
              name: String(data.get("name")),
              fatherName: String(data.get("fatherName")),
              gender: String(data.get("gender")) as typeof p.gender,
              dateOfBirth: String(data.get("dateOfBirth")),
              state: String(data.get("state")),
            });
            setSaved(true);
          }}
        >
          <label>
            <span className="label">{t("prof.fullName")}</span>
            <input className="input" name="name" defaultValue={p.name} />
          </label>
          <label>
            <span className="label">{t("prof.parentName")}</span>
            <input className="input" name="fatherName" defaultValue={p.fatherName} />
          </label>
          <label>
            <span className="label">{t("prof.gender")}</span>
            <select className="input" name="gender" defaultValue={p.gender}>
              <option value="Female">{t("prof.female")}</option>
              <option value="Male">{t("prof.male")}</option>
              <option value="Other">{t("prof.other")}</option>
            </select>
          </label>
          <label>
            <span className="label">{t("prof.dob")}</span>
            <input className="input" type="date" name="dateOfBirth" defaultValue={p.dateOfBirth} />
          </label>
          <label className="md:col-span-2">
            <span className="label">{t("prof.stateAz")}</span>
            <select className="input" name="state" defaultValue={p.state}>
              {indianStates.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-primary w-fit">
            {t("prof.savePersonal")}
          </button>
        </form>
      </Surface>
    </div>
  );
}
