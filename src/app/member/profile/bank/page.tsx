"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";

export default function BankProfilePage() {
  const { session, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);
  if (!session) return null;

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/profile", label: "Manage" }, { label: "Bank details" }]} />
      <PageHeader title="Edit bank details" description="Changes stay on this page after save." />
      {saved ? <AlertBanner tone="success" title="Bank details saved" className="mb-5" /> : null}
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
            <span className="label">Bank name</span>
            <input className="input" name="bankName" defaultValue={session.profile.bankName} />
          </label>
          <label>
            <span className="label">Account number</span>
            <input className="input" name="accountNumber" defaultValue={session.profile.accountNumber} />
          </label>
          <label>
            <span className="label">IFSC</span>
            <input className="input" name="ifsc" defaultValue={session.profile.ifsc} />
          </label>
          <button type="submit" className="btn-primary w-fit">
            Save bank details
          </button>
        </form>
      </Surface>
    </div>
  );
}
