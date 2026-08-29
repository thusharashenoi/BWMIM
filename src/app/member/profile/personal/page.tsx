"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { indianStates } from "@/lib/data/mock-member";

export default function PersonalProfilePage() {
  const { session, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);
  if (!session) return null;
  const p = session.profile;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: "Manage" }, { label: "Personal details" }]} />
      <PageHeader title="Edit personal details" description="This form saves here. It does not redirect to member ID." />
      {saved ? (
        <AlertBanner tone="success" title="Saved" className="mb-5">
          Personal details updated for UAN {session.uan}.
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
            <span className="label">Full name</span>
            <input className="input" name="name" defaultValue={p.name} />
          </label>
          <label>
            <span className="label">Father / mother name</span>
            <input className="input" name="fatherName" defaultValue={p.fatherName} />
          </label>
          <label>
            <span className="label">Gender</span>
            <select className="input" name="gender" defaultValue={p.gender}>
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            <span className="label">Date of birth</span>
            <input className="input" type="date" name="dateOfBirth" defaultValue={p.dateOfBirth} />
          </label>
          <label className="md:col-span-2">
            <span className="label">State (A–Z)</span>
            <select className="input" name="state" defaultValue={p.state}>
              {indianStates.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button type="submit" className="btn-primary w-fit">
            Save personal details
          </button>
        </form>
      </Surface>
    </div>
  );
}
