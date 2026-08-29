"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { EmptyState, StatusBadge } from "@/components/member/workflow-primitives";
import { PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { localizeSeed } from "@/lib/i18n/seed-text";
import { formatInr } from "@/lib/utils";

const purposeKeys: Record<string, string> = {
  "Cessation of employment": "screens.claims.purposes.cessation",
  Retirement: "screens.claims.purposes.retirement",
  "Permanent disablement": "screens.claims.purposes.disablement",
  "Withdrawal benefit": "screens.claims.purposes.withdrawalBenefit",
  "Scheme certificate": "screens.claims.purposes.schemeCertificate",
  "Superannuation pension": "screens.claims.purposes.superannuationPension",
  "Early pension": "screens.claims.purposes.earlyPension",
  "Disablement pension": "screens.claims.purposes.disablementPension",
  "Widow / widower pension": "screens.claims.purposes.widowPension",
  "Medical treatment": "screens.claims.purposes.medicalTreatment",
  Housing: "screens.claims.purposes.housing",
  Education: "screens.claims.purposes.education",
  Marriage: "screens.claims.purposes.marriage",
  "Natural calamity": "screens.claims.purposes.naturalCalamity",
  "PF balance (Form 20)": "screens.claims.purposes.pfBalance",
  "Monthly pension (Form 10D)": "screens.claims.purposes.monthlyPension",
  "EDLI insurance (Form 5-IF)": "screens.claims.purposes.edliInsurance",
  "All applicable benefits": "screens.claims.purposes.allBenefits",
};

const eventTitleKeys: Record<string, string> = {
  "Claim submitted": "screens.claims.events.submittedTitle",
  "Eligibility checks started": "screens.claims.events.checksTitle",
  "Claim approved": "screens.claims.events.approvedTitle",
  "Payment settled": "screens.claims.events.settledTitle",
};

const eventBodyKeys: Record<string, string> = {
  "Online claim and declaration received.": "screens.claims.events.submittedBody",
  "Online claim received.": "screens.claims.events.receivedBody",
  "Member, KYC and bank details are being verified.": "screens.claims.events.checksBody",
  "Eligibility and bank verification completed.": "screens.claims.events.approvedBody",
  "Amount credited to the verified bank account.": "screens.claims.events.settledBody",
};

const documentCategoryKeys: Record<string, string> = {
  "Supporting document": "screens.claims.track.supportingDocument",
};

const decisionKeys: Record<string, string> = {
  "Approved within the eligible medical advance limit.": "screens.claims.track.medicalAdvanceApproved",
};

export default function TrackClaimsPage() {
  const { session } = useAuth();
  const t = useT();
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const claimTitle = useCallback(
    (claim: NonNullable<typeof session>["claims"][number]) => {
      const typeKey = `screens.claims.types.${claim.type}`;
      const translatedType = t(typeKey);
      if (translatedType === typeKey) return localizeSeed(t, claim.title);
      if (!claim.purpose) return translatedType;
      const purposeKey = purposeKeys[claim.purpose];
      return purposeKey
        ? t("screens.claims.titleWithPurpose", { type: translatedType, purpose: t(purposeKey) })
        : localizeSeed(t, claim.title);
    },
    [t],
  );

  useEffect(() => {
    setSelectedId(new URLSearchParams(window.location.search).get("claim") ?? "");
  }, []);
  const filtered = useMemo(() => {
    if (!session) return [];
    const normalized = query.trim().toLowerCase();
    return session.claims.filter((claim) =>
      (status === "all" || claim.status === status) &&
      (!normalized || `${claim.id} ${claim.acknowledgementNumber ?? ""} ${claim.title} ${claimTitle(claim)} ${claim.memberId}`.toLowerCase().includes(normalized)),
    );
  }, [claimTitle, query, session, status]);
  if (!session) return null;
  const selected = filtered.find((claim) => claim.id === selectedId) ?? filtered[0];
  const statuses = Array.from(new Set(session.claims.map((claim) => claim.status)));

  const nextAction =
    selected?.status === "draft" ? { label: t("screens.claims.track.resume"), href: selected.type === "form-13" ? "/member/transfer" : `/member/claims/${selected.type}` } :
    selected?.status === "action-required" ? { label: t("screens.claims.track.reviewAction"), href: `/member/claims/${selected.type}` } :
    selected?.status === "settled" ? { label: t("screens.claims.track.checkPassbook"), href: "/member/passbook" } :
    selected ? { label: t("screens.claims.track.dashboard"), href: "/member" } : null;
  const routeLabel = selected?.claimVariant === "aadhaar" ? t("screens.claims.track.routes.aadhaar") :
    selected?.claimVariant === "non-aadhaar" ? t("screens.claims.track.routes.nonAadhaar") :
    selected?.claimVariant === "death" ? t("screens.claims.track.routes.death") :
    selected?.claimVariant === "pension" ? t("screens.claims.track.routes.pension") :
    selected ? t(`screens.claims.types.${selected.type}`) : "";

  return (
    <div>
      <PageHeader title={t("member.pages.trackClaimsTitle")} description={t("screens.claims.track.description")} actions={<Link href="/member/claims" className="btn-primary">{t("screens.claims.track.fileClaim")}</Link>} />
      <Surface className="mb-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_14rem]">
          <label><span className="label">{t("screens.claims.track.searchLabel")}</span><input className="input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("screens.claims.track.searchPlaceholder")} /></label>
          <label><span className="label">{t("common.status")}</span><select className="input" value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">{t("screens.claims.track.allStatuses")}</option>{statuses.map((item) => <option key={item} value={item}>{t(`screens.status.${item}`)}</option>)}</select></label>
        </div>
      </Surface>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(18rem,0.8fr)_minmax(0,1.4fr)]">
        <Surface>
          <h2 className="font-semibold text-navy-950">{t(filtered.length === 1 ? "screens.claims.track.claimCount" : "screens.claims.track.claimsCount", { count: filtered.length })}</h2>
          {filtered.length ? <div className="mt-4 grid gap-3">{filtered.map((claim) => (
            <button key={claim.id} type="button" onClick={() => setSelectedId(claim.id)} aria-pressed={selected?.id === claim.id} className={`w-full rounded-2xl border p-4 text-left ${selected?.id === claim.id ? "border-navy-700 bg-navy-50" : "border-navy-100 bg-white hover:bg-navy-50"}`}>
              <div className="flex flex-wrap items-start justify-between gap-2"><span className="font-semibold">{claim.id}</span><StatusBadge status={claim.status} /></div>
              <p className="mt-2 text-sm">{claimTitle(claim)}</p>
              <p className="mt-1 text-xs text-navy-600">{t("screens.claims.track.updatedSummary", { date: claim.lastUpdated, amount: claim.amount ? formatInr(claim.amount) : t("screens.claims.track.noLumpSumAmount") })}</p>
            </button>
          ))}</div> : <div className="mt-4"><EmptyState title={t("screens.claims.track.noMatches")} body={t("screens.claims.track.noMatchesBody")} /></div>}
        </Surface>

        {selected ? (
          <div className="grid gap-6">
            <Surface>
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wider text-navy-600">{selected.acknowledgementNumber ?? t("screens.claims.track.savedDraft")}</p><h2 className="mt-1 font-display text-2xl font-semibold text-navy-950">{claimTitle(selected)}</h2></div><StatusBadge status={selected.status} /></div>
              <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                <div><dt className="text-navy-600">{t("screens.claims.track.claimId")}</dt><dd className="font-semibold">{selected.id}</dd></div>
                <div><dt className="text-navy-600">{t("screens.claims.track.memberId")}</dt><dd className="break-all font-semibold">{selected.memberId}</dd></div>
                <div><dt className="text-navy-600">{selected.status === "draft" ? t("screens.claims.track.saved") : t("screens.claims.track.submitted")}</dt><dd className="font-semibold">{selected.submittedOn}</dd></div>
                <div><dt className="text-navy-600">{t("common.amount")}</dt><dd className="font-semibold">{selected.amount ? formatInr(selected.amount) : t("screens.claims.track.notLumpSumClaim")}</dd></div>
                <div><dt className="text-navy-600">{t("screens.claims.track.route")}</dt><dd className="font-semibold">{routeLabel}</dd></div>
                <div><dt className="text-navy-600">{t("screens.common.lastUpdated")}</dt><dd className="font-semibold">{selected.lastUpdated}</dd></div>
              </dl>
              {nextAction ? <Link href={nextAction.href} className="btn-primary mt-6">{nextAction.label}</Link> : null}
            </Surface>

            <Surface>
              <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.common.timeline")}</h2>
              {selected.events?.length ? <ol className="mt-5 grid gap-4">{selected.events.map((event) => <li key={event.id} className="border-l-2 border-navy-200 pl-4"><div className="flex flex-wrap items-center justify-between gap-2"><strong>{eventTitleKeys[event.title] ? t(eventTitleKeys[event.title]) : event.title}</strong>{event.status ? <StatusBadge status={event.status} /> : null}</div><p className="mt-1 text-sm text-navy-700">{event.date} · {eventBodyKeys[event.description] ? t(eventBodyKeys[event.description]) : event.description}</p></li>)}</ol> : <p className="mt-3 text-sm text-navy-600">{t("screens.claims.track.timelineDraft")}</p>}
            </Surface>

            <div className="grid gap-6 sm:grid-cols-2">
              <Surface>
                <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.common.documents")}</h2>
                {selected.documents?.length ? <ul className="mt-4 grid gap-3 text-sm">{selected.documents.map((document) => <li key={document.id} className="rounded-xl bg-navy-50 p-3"><strong className="block break-all">{document.name}</strong><span className="text-xs text-navy-600">{t("screens.claims.track.metadata", { category: documentCategoryKeys[document.category] ? t(documentCategoryKeys[document.category]) : document.category, size: Math.max(1, Math.round(document.size / 1024)) })}</span></li>)}</ul> : <p className="mt-3 text-sm text-navy-600">{t("screens.claims.track.noDocuments")}</p>}
              </Surface>
              <Surface>
                <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.claims.track.decisionTitle")}</h2>
                {selected.settlement ? <dl className="mt-4 grid gap-3 text-sm"><div><dt className="text-navy-600">{t("screens.claims.track.settledAmount")}</dt><dd className="font-semibold">{formatInr(selected.settlement.amount)}</dd></div><div><dt className="text-navy-600">{t("screens.claims.track.paymentDate")}</dt><dd className="font-semibold">{selected.settlement.date}</dd></div><div><dt className="text-navy-600">{t("screens.claims.track.transactionReference")}</dt><dd className="break-all font-semibold">{selected.settlement.transactionReference}</dd></div></dl> : selected.decisionReason ? <p className="mt-3 text-sm text-navy-700">{decisionKeys[selected.decisionReason] ? t(decisionKeys[selected.decisionReason]) : selected.decisionReason}</p> : <p className="mt-3 text-sm text-navy-600">{t("screens.claims.track.noDecision")}</p>}
              </Surface>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
