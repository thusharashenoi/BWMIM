"use client";

import { BrandMark } from "@/components/layout/logo";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function UanCard() {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;
  const { profile } = session;
  const current = session.accounts.find((account) => account.isCurrent) ?? session.accounts[0];

  return (
    <article className="overflow-hidden rounded-3xl border border-navy-200 bg-white shadow-card">
      <div className="flex items-center justify-between gap-4 bg-navy-950 px-5 py-4 text-white sm:px-6">
        <BrandMark compact />
        <p className="text-right text-[11px] uppercase tracking-[0.16em] text-saffron">{t("member.uanCard")}</p>
      </div>
      <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:p-6">
        <div className="grid h-24 w-24 place-items-center rounded-2xl bg-navy-900 font-display text-3xl font-semibold text-white" aria-hidden>
          {initials(profile.name)}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">{t("screens.widgets.universalAccountNumber")}</p>
          <p className="mt-1 font-mono text-2xl font-semibold tracking-wide text-navy-950">{session.uan}</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-navy-950">{profile.name}</h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-navy-600">{t("screens.widgets.fatherMother")}</dt>
              <dd className="font-semibold">{profile.fatherName}</dd>
            </div>
            <div>
              <dt className="text-navy-600">{t("screens.common.dob")}</dt>
              <dd className="font-semibold">{new Date(`${profile.dateOfBirth}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</dd>
            </div>
            <div>
              <dt className="text-navy-600">{t("screens.widgets.gender")}</dt>
              <dd className="font-semibold">{profile.gender}</dd>
            </div>
            <div>
              <dt className="text-navy-600">{t("screens.widgets.aadhaar")}</dt>
              <dd className="font-semibold">{profile.aadhaar}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-t border-navy-100 bg-navy-50 px-5 py-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-navy-600">{t("screens.widgets.currentEstablishment")}</p>
        <p className="mt-1 font-semibold text-navy-950">{current.establishmentName}</p>
        <p className="mt-1 break-all font-mono text-xs text-navy-700">{current.memberId}</p>
        <p className="mt-3 text-xs text-navy-600">
          {t("screens.widgets.linkedMemberIds", { ids: session.accounts.map((account) => account.memberId).join(" · ") })}
        </p>
      </div>
    </article>
  );
}
