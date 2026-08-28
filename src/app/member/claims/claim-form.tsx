"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MemberIdSelect } from "@/components/member/member-id-select";
import { AlertBanner } from "@/components/ui/alert";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { CALENDAR_MONTHS } from "@/lib/months";
import { useAuth } from "@/lib/auth/auth-context";
import type { ClaimType } from "@/types";

export function ClaimForm({
  type,
  title,
  description,
  fields,
}: {
  type: ClaimType;
  title: string;
  description: string;
  fields: { name: string; label: string; type?: string; options?: string[] }[];
}) {
  const { session, addClaim } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [amount, setAmount] = useState("10000");

  if (!session) return null;

  return (
    <div>
      <PageHeader title={title} description={description} />
      <Surface>
        {error ? (
          <AlertBanner tone="danger" title="Claim not submitted" className="mb-5">
            {error}
          </AlertBanner>
        ) : null}
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const value = Number(amount);
            if (!value || value < 1) {
              setError("Enter a valid claim amount. This field cannot be empty.");
              return;
            }
            const id = `CLM-${new Date().getFullYear()}-${String(session.claims.length + 2001).padStart(5, "0")}`;
            addClaim({
              id,
              type,
              title,
              amount: value,
              status: "submitted",
              submittedOn: new Date().toLocaleDateString("en-IN"),
              lastUpdated: new Date().toLocaleDateString("en-IN"),
              memberId: session.selectedMemberId,
            });
            router.push("/member/claims/track");
          }}
        >
          <MemberIdSelect />
          {fields.map((field) => (
            <label key={field.name}>
              <span className="label">{field.label}</span>
              {field.options ? (
                <select className="input" name={field.name} defaultValue={field.options[0]}>
                  {field.options.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input className="input" name={field.name} type={field.type ?? "text"} />
              )}
            </label>
          ))}
          <label>
            <span className="label">Amount (₹)</span>
            <input className="input" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <label>
            <span className="label">Preferred month of credit (calendar order)</span>
            <select className="input" defaultValue="1">
              {CALENDAR_MONTHS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.en}
                </option>
              ))}
            </select>
          </label>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" className="btn-primary">
              Submit claim
            </button>
            <button type="button" className="btn-ghost" onClick={() => router.push("/member/claims")}>
              Cancel
            </button>
          </div>
        </form>
      </Surface>
    </div>
  );
}
