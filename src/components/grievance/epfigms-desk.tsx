"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AlertBanner } from "@/components/ui/alert";
import { Surface } from "@/components/ui/page-header";
import {
  DocumentMetadataSelector,
  EmptyState,
  MockOtp,
  StatusBadge,
  StepIndicator,
} from "@/components/member/workflow-primitives";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { localizeSeed } from "@/lib/i18n/seed-text";
import { cn } from "@/lib/utils";
import type { DocumentMetadata, GrievanceRecord } from "@/types";

const categories: Record<string, string[]> = {
  "PF contribution & passbook": [
    "Contribution not reflected",
    "Incorrect contribution amount",
    "Passbook balance mismatch",
    "Interest not credited",
    "Employer default",
  ],
  "Final settlement / withdrawal": [
    "Claim settlement delayed",
    "Claim rejected",
    "Incorrect settlement amount",
    "Payment not received",
    "Form 19 / Form 10C issue",
  ],
  "PF advance": ["Form 31 delayed", "Advance rejected", "Eligible amount issue", "Purpose / document issue"],
  "Transfer of PF account": [
    "Transfer request delayed",
    "Transfer status not updated",
    "Previous service not linked",
    "Annexure K required",
  ],
  "Member profile & KYC": [
    "Name / date of birth correction",
    "Aadhaar linking",
    "PAN verification",
    "Bank KYC",
    "Mobile / email update",
  ],
  "Pension & EPS": [
    "Pension claim delayed",
    "Scheme certificate",
    "PPO issue",
    "Pension amount / arrears",
    "Digital life certificate",
  ],
  "Employer & service history": [
    "Date of joining / exit",
    "Member ID not linked",
    "Establishment not traceable",
    "Service history mismatch",
  ],
  "Death claim & nomination": [
    "Death claim delayed",
    "Nomination issue",
    "Legal heir / beneficiary issue",
    "EDLI benefit",
  ],
  "Technical / portal issue": ["Login / OTP issue", "Online service unavailable", "Incorrect portal data", "Other technical issue"],
};

const pendingStatuses = new Set(["registered", "under-examination"]);

const categoryKeys: Record<string, string> = {
  "PF contribution & passbook": "contribution",
  "Final settlement / withdrawal": "settlement",
  "PF advance": "advance",
  "Transfer of PF account": "transfer",
  "Member profile & KYC": "profile",
  "Pension & EPS": "pension",
  "Employer & service history": "employer",
  "Death claim & nomination": "death",
  "Technical / portal issue": "technical",
};

const subcategoryKeys: Record<string, string> = {
  "Contribution not reflected": "contributionNotReflected",
  "Incorrect contribution amount": "incorrectContribution",
  "Passbook balance mismatch": "passbookMismatch",
  "Interest not credited": "interestNotCredited",
  "Employer default": "employerDefault",
  "Claim settlement delayed": "settlementDelayed",
  "Claim rejected": "claimRejected",
  "Incorrect settlement amount": "incorrectSettlement",
  "Payment not received": "paymentNotReceived",
  "Form 19 / Form 10C issue": "form19Or10c",
  "Form 31 delayed": "form31Delayed",
  "Advance rejected": "advanceRejected",
  "Eligible amount issue": "eligibleAmount",
  "Purpose / document issue": "purposeDocument",
  "Transfer request delayed": "transferDelayed",
  "Transfer status not updated": "transferStatus",
  "Previous service not linked": "serviceNotLinked",
  "Annexure K required": "annexureK",
  "Name / date of birth correction": "nameDobCorrection",
  "Aadhaar linking": "aadhaarLinking",
  "PAN verification": "panVerification",
  "Bank KYC": "bankKyc",
  "Mobile / email update": "mobileEmail",
  "Pension claim delayed": "pensionDelayed",
  "Scheme certificate": "schemeCertificate",
  "PPO issue": "ppoIssue",
  "Pension amount / arrears": "pensionAmount",
  "Digital life certificate": "lifeCertificate",
  "Date of joining / exit": "joiningExit",
  "Member ID not linked": "memberIdNotLinked",
  "Establishment not traceable": "establishmentNotTraceable",
  "Service history mismatch": "serviceMismatch",
  "Death claim delayed": "deathClaimDelayed",
  "Nomination issue": "nominationIssue",
  "Legal heir / beneficiary issue": "beneficiaryIssue",
  "EDLI benefit": "edliBenefit",
  "Login / OTP issue": "loginOtp",
  "Online service unavailable": "serviceUnavailable",
  "Incorrect portal data": "incorrectPortalData",
  "Other technical issue": "otherTechnical",
};

type Translate = (path: string, vars?: Record<string, string | number>) => string;

function categoryLabel(t: Translate, value: string) {
  const key = categoryKeys[value];
  return key ? t(`grievanceDesk.categories.${key}`) : value;
}

function subcategoryLabel(t: Translate, value: string) {
  const key = subcategoryKeys[value];
  return key ? t(`grievanceDesk.subcategories.${key}`) : value;
}

function officeLabel(t: Translate, value: string) {
  const localized = localizeSeed(t, value);
  return localized === value && value === "Concerned EPFO Regional Office"
    ? t("grievanceDesk.offices.concerned")
    : localized;
}

function statusLabel(t: Translate, value: string) {
  const keys: Record<string, string> = {
    registered: "registered",
    "under-examination": "underExamination",
    resolved: "resolved",
    closed: "closed",
  };
  const key = keys[value];
  return key ? t(`grievanceDesk.status.${key}`) : value;
}

function officeFor(memberId: string) {
  if (memberId.startsWith("MH")) return "Regional Office, Bandra";
  if (memberId.startsWith("DL")) return "Regional Office, Delhi South";
  return "Concerned EPFO Regional Office";
}

function today() {
  return new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function metadataFromFiles(files: FileList | null, category: string): DocumentMetadata[] {
  return Array.from(files ?? []).map((file, index) => ({
    id: `doc-${Date.now()}-${index}`,
    name: file.name,
    category,
    size: file.size,
    mimeType: file.type || "application/octet-stream",
    addedOn: new Date().toISOString(),
  }));
}

export function EpfigmsDesk() {
  const {
    session,
    submitGrievance,
    sendGrievanceReminder,
    addGrievanceDocuments,
    submitGrievanceFeedback,
  } = useAuth();
  const t = useT();
  const steps = [
    t("grievanceDesk.steps.grievance"),
    t("grievanceDesk.steps.documents"),
    t("grievanceDesk.steps.review"),
    t("grievanceDesk.steps.verify"),
  ];
  const [view, setView] = useState<"history" | "new" | "detail">("history");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [step, setStep] = useState(0);
  const [memberId, setMemberId] = useState(session?.selectedMemberId ?? "");
  const [category, setCategory] = useState(Object.keys(categories)[0]);
  const [subcategory, setSubcategory] = useState(categories[Object.keys(categories)[0]][0]);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [relatedType, setRelatedType] = useState<GrievanceRecord["relatedType"] | "">("");
  const [relatedReference, setRelatedReference] = useState("");
  const [documents, setDocuments] = useState<DocumentMetadata[]>([]);
  const [declaration, setDeclaration] = useState(false);
  const [receipt, setReceipt] = useState<GrievanceRecord | null>(null);
  const [reminderRemarks, setReminderRemarks] = useState("");
  const [additionalDocs, setAdditionalDocs] = useState<DocumentMetadata[]>([]);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!session) return;
    setMemberId((current) =>
      session.accounts.some((account) => account.memberId === current) ? current : session.selectedMemberId,
    );
    const requestedCase = new URLSearchParams(window.location.search).get("case");
    if (requestedCase && (session.grievances ?? []).some((item) => item.id === requestedCase)) {
      setSelectedId(requestedCase);
      setView("detail");
    }
  }, [session]);

  const grievances = session?.grievances ?? [];
  const selected = grievances.find((item) => item.id === selectedId) ?? receipt;
  const account = session?.accounts.find((item) => item.memberId === memberId);
  const relatedOptions = useMemo(() => {
    if (!session || !relatedType) return [];
    if (relatedType === "claim") return session.claims.map((item) => item.acknowledgementNumber ?? item.id);
    if (relatedType === "transfer") return (session.transfers ?? []).map((item) => item.acknowledgementNumber);
    if (relatedType === "certificate") return (session.schemeCertificates ?? []).map((item) => item.certificateNumber);
    return [];
  }, [relatedType, session]);
  const filtered = grievances.filter((item) => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const haystack = `${item.registrationNumber} ${item.subject} ${item.category} ${item.office}`.toLowerCase();
    return matchesStatus && haystack.includes(query.trim().toLowerCase());
  });

  if (!session) {
    return (
      <div className="space-y-5">
        <AlertBanner tone="info" title={t("grievanceDesk.public.signInTitle")}>
          {t("grievanceDesk.public.signInBody")}{" "}
          <Link href="/login?next=/miscellaneous/grievance" className="font-semibold underline">
            {t("grievanceDesk.public.signInWithUan")}
          </Link>
          .
        </AlertBanner>
        <Surface>
          <h2 className="font-display text-2xl font-semibold text-navy-950">{t("grievanceDesk.public.aboutTitle")}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-navy-800/85">
            {t("grievanceDesk.public.aboutBody")}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              [t("grievanceDesk.public.features.registerTitle"), t("grievanceDesk.public.features.registerBody")],
              [t("grievanceDesk.public.features.trackTitle"), t("grievanceDesk.public.features.trackBody")],
              [t("grievanceDesk.public.features.followUpTitle"), t("grievanceDesk.public.features.followUpBody")],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl bg-navy-50 p-4">
                <h3 className="font-semibold text-navy-950">{title}</h3>
                <p className="mt-1 text-sm text-navy-700">{body}</p>
              </div>
            ))}
          </div>
          <Link href="/login?next=/miscellaneous/grievance" className="btn-primary mt-6">
            {t("grievanceDesk.public.continueToSignIn")}
          </Link>
        </Surface>
      </div>
    );
  }

  const resetForm = () => {
    setStep(0);
    setMemberId(session.selectedMemberId);
    setCategory(Object.keys(categories)[0]);
    setSubcategory(categories[Object.keys(categories)[0]][0]);
    setSubject("");
    setDescription("");
    setRelatedType("");
    setRelatedReference("");
    setDocuments([]);
    setDeclaration(false);
    setReceipt(null);
  };

  const openDetail = (id: string) => {
    setSelectedId(id);
    setAdditionalDocs([]);
    setReminderRemarks("");
    setView("detail");
  };

  const submit = () => {
    const stamp = Date.now();
    const date = today();
    const serial = String(stamp).slice(-6);
    const grievance: GrievanceRecord = {
      id: `grv-${stamp}`,
      registrationNumber: `EPFIGMS/${new Date().getFullYear()}/${serial}`,
      acknowledgementNumber: `ACK-GRV-${String(new Date().getFullYear()).slice(-2)}${serial}`,
      memberId,
      category,
      subcategory,
      subject,
      description,
      office: officeFor(memberId),
      status: "registered",
      createdOn: date,
      updatedOn: date,
      relatedType: relatedType || undefined,
      relatedReference: relatedReference || undefined,
      documents,
      reminderCount: 0,
      events: [
        {
          id: `event-${stamp}`,
          date,
          title: "Grievance registered",
          description: "Complaint received and acknowledgement generated.",
          status: "submitted",
        },
        {
          id: `event-${stamp}-route`,
          date,
          title: "Routed to field office",
          description: "Automatically routed using the linked member ID.",
          status: "under-review",
        },
      ],
    };
    submitGrievance(grievance);
    setReceipt(grievance);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("grievanceDesk.views.ariaLabel")}>
        <button
          type="button"
          className={cn(view === "history" ? "btn-primary" : "btn-ghost")}
          onClick={() => setView("history")}
        >
          {t("grievanceDesk.views.myGrievances")}
        </button>
        <button
          type="button"
          className={cn(view === "new" ? "btn-primary" : "btn-ghost")}
          onClick={() => {
            resetForm();
            setView("new");
          }}
        >
          {t("grievanceDesk.views.register")}
        </button>
      </div>

      {view === "history" ? (
        <Surface>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-navy-950">{t("grievanceDesk.history.title")}</h2>
              <p className="mt-1 text-sm text-navy-700">
                {t(grievances.length === 1 ? "grievanceDesk.history.recordCount" : "grievanceDesk.history.recordCountPlural", {
                  count: grievances.length,
                })}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label>
                <span className="label">{t("grievanceDesk.history.searchLabel")}</span>
                <input
                  type="search"
                  className="input"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t("grievanceDesk.history.searchPlaceholder")}
                />
              </label>
              <label>
                <span className="label">{t("grievanceDesk.history.filterStatus")}</span>
                <select className="input" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option value="all">{t("grievanceDesk.history.allStatuses")}</option>
                  <option value="registered">{t("grievanceDesk.status.registered")}</option>
                  <option value="under-examination">{t("grievanceDesk.status.underExamination")}</option>
                  <option value="resolved">{t("grievanceDesk.status.resolved")}</option>
                  <option value="closed">{t("grievanceDesk.status.closed")}</option>
                </select>
              </label>
            </div>
          </div>
          {filtered.length ? (
            <ul className="mt-6 divide-y divide-navy-100">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => openDetail(item.id)}
                    className="grid w-full gap-3 py-5 text-left hover:bg-navy-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy-600 sm:grid-cols-[1fr_auto]"
                    aria-label={t("grievanceDesk.history.openAriaLabel", { number: item.registrationNumber })}
                  >
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-navy-600">
                        {item.registrationNumber} · {item.createdOn}
                      </span>
                      <span className="mt-1 block font-semibold text-navy-950">{localizeSeed(t, item.subject)}</span>
                      <span className="mt-1 block text-sm text-navy-700">
                        {categoryLabel(t, localizeSeed(t, item.category))} · {officeLabel(t, item.office)}
                      </span>
                    </span>
                    <span className="self-start"><StatusBadge status={statusLabel(t, item.status)} /></span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6">
              <EmptyState title={t("grievanceDesk.history.emptyTitle")} body={t("grievanceDesk.history.emptyBody")} />
            </div>
          )}
        </Surface>
      ) : null}

      {view === "new" ? (
        <Surface>
          <h2 className="font-display text-2xl font-semibold text-navy-950">{t("grievanceDesk.registration.title")}</h2>
          <p className="mt-1 text-sm text-navy-700">{t("grievanceDesk.registration.intro")}</p>
          {receipt ? (
            <div className="mt-6">
              <AlertBanner tone="success" title={t("grievanceDesk.registration.successTitle")}>
                {t("grievanceDesk.registration.successBody", {
                  registration: receipt.registrationNumber,
                  acknowledgement: receipt.acknowledgementNumber ?? "",
                  office: officeLabel(t, receipt.office),
                })}
              </AlertBanner>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className="btn-primary" onClick={() => openDetail(receipt.id)}>{t("grievanceDesk.registration.viewAcknowledgement")}</button>
                <button type="button" className="btn-ghost" onClick={() => { resetForm(); setView("new"); }}>{t("grievanceDesk.registration.registerAnother")}</button>
              </div>
            </div>
          ) : (
            <form
              className="mt-6"
              onSubmit={(event) => {
                event.preventDefault();
                if (step < 3) setStep(step + 1);
              }}
            >
              <StepIndicator steps={steps} current={step} />
              {step === 0 ? (
                <div className="grid gap-5">
                  <div className="grid gap-4 rounded-2xl bg-navy-50 p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                    <div><span className="block text-navy-600">UAN</span><strong>{session.uan}</strong></div>
                    <div><span className="block text-navy-600">{t("grievanceDesk.form.memberName")}</span><strong>{session.profile.name}</strong></div>
                    <div><span className="block text-navy-600">{t("grievanceDesk.form.mobile")}</span><strong>{session.profile.mobile}</strong></div>
                    <div><span className="block text-navy-600">{t("grievanceDesk.form.email")}</span><strong className="break-all">{session.profile.email}</strong></div>
                  </div>
                  <label>
                    <span className="label">{t("grievanceDesk.form.linkedMemberId")}</span>
                    <select className="input" value={memberId} onChange={(event) => setMemberId(event.target.value)} required>
                      {session.accounts.map((item) => (
                        <option key={item.memberId} value={item.memberId}>
                          {item.memberId} — {item.establishmentName}{item.isCurrent ? ` (${t("member.currentAccount")})` : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                    <strong>{t("grievanceDesk.form.autoRoutedOffice")}</strong> {officeLabel(t, officeFor(memberId))}
                    {account ? ` · ${account.establishmentName}` : ""}
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label>
                      <span className="label">{t("screens.common.category")}</span>
                      <select
                        className="input"
                        value={category}
                        onChange={(event) => {
                          setCategory(event.target.value);
                          setSubcategory(categories[event.target.value][0]);
                        }}
                      >
                        {Object.keys(categories).map((item) => <option key={item} value={item}>{categoryLabel(t, item)}</option>)}
                      </select>
                    </label>
                    <label>
                      <span className="label">{t("grievanceDesk.form.subcategory")}</span>
                      <select className="input" value={subcategory} onChange={(event) => setSubcategory(event.target.value)}>
                        {categories[category].map((item) => <option key={item} value={item}>{subcategoryLabel(t, item)}</option>)}
                      </select>
                    </label>
                  </div>
                  <label>
                    <span className="label">{t("grievanceDesk.form.subject")}</span>
                    <input className="input" value={subject} onChange={(event) => setSubject(event.target.value)} maxLength={120} required />
                  </label>
                  <label>
                    <span className="label">{t("grievanceDesk.form.description")}</span>
                    <textarea className="input min-h-32" value={description} onChange={(event) => setDescription(event.target.value)} minLength={20} maxLength={2000} required />
                    <span className="mt-1 block text-xs text-navy-600">{t("grievanceDesk.form.characterCount", { count: description.length })}</span>
                  </label>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label>
                      <span className="label">{t("grievanceDesk.form.relatedApplication")}</span>
                      <select
                        className="input"
                        value={relatedType}
                        onChange={(event) => {
                          setRelatedType(event.target.value as typeof relatedType);
                          setRelatedReference("");
                        }}
                      >
                        <option value="">{t("grievanceDesk.form.none")}</option>
                        <option value="claim">{t("grievanceDesk.form.claim")}</option>
                        <option value="transfer">{t("grievanceDesk.form.transfer")}</option>
                        <option value="certificate">{t("grievanceDesk.form.schemeCertificate")}</option>
                        <option value="other">{t("grievanceDesk.form.otherReference")}</option>
                      </select>
                    </label>
                    {relatedType ? (
                      <label>
                        <span className="label">{t("screens.common.referenceNumber")}</span>
                        {relatedType !== "other" && relatedOptions.length ? (
                          <select className="input" value={relatedReference} onChange={(event) => setRelatedReference(event.target.value)}>
                            <option value="">{t("grievanceDesk.form.selectReference")}</option>
                            {relatedOptions.map((item) => <option key={item}>{item}</option>)}
                          </select>
                        ) : (
                          <input className="input" value={relatedReference} onChange={(event) => setRelatedReference(event.target.value)} />
                        )}
                      </label>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {step === 1 ? (
                <div>
                  <h3 className="font-semibold text-navy-950">{t("grievanceDesk.documents.supportingTitle")}</h3>
                  <p className="mt-1 text-sm text-navy-700">{t("grievanceDesk.documents.supportingBody")}</p>
                  <div className="mt-4">
                    <label className="block rounded-2xl border border-dashed border-navy-300 bg-navy-50 p-4">
                      <span className="label">{t("grievanceDesk.documents.choose")}</span>
                      <input
                        type="file"
                        multiple
                        className="block w-full text-sm"
                        onChange={(event) => {
                          setDocuments((current) => [...current, ...metadataFromFiles(event.target.files, "Grievance support")]);
                          event.target.value = "";
                        }}
                      />
                    </label>
                  </div>
                  <DocumentList documents={documents} onRemove={(id) => setDocuments((items) => items.filter((item) => item.id !== id))} />
                </div>
              ) : null}

              {step === 2 ? (
                <div className="space-y-5">
                  <dl className="grid gap-4 rounded-2xl bg-navy-50 p-5 sm:grid-cols-2">
                    <ReviewItem label={t("grievanceDesk.review.memberId")} value={memberId} />
                    <ReviewItem label={t("grievanceDesk.review.routedOffice")} value={officeLabel(t, officeFor(memberId))} />
                    <ReviewItem label={t("screens.common.category")} value={`${categoryLabel(t, category)} — ${subcategoryLabel(t, subcategory)}`} />
                    <ReviewItem label={t("grievanceDesk.review.subject")} value={subject} />
                    <ReviewItem label={t("grievanceDesk.review.relatedReference")} value={relatedReference || t("grievanceDesk.form.none")} />
                    <ReviewItem label={t("screens.common.documents")} value={t("grievanceDesk.documents.attachedCount", { count: documents.length })} />
                    <div className="sm:col-span-2"><ReviewItem label={t("grievanceDesk.review.description")} value={description} /></div>
                  </dl>
                  <label className="flex items-start gap-3 rounded-xl border border-navy-200 p-4">
                    <input type="checkbox" className="mt-1 size-4" checked={declaration} onChange={(event) => setDeclaration(event.target.checked)} required />
                    <span className="text-sm text-navy-800">{t("grievanceDesk.review.declaration")}</span>
                  </label>
                </div>
              ) : null}

              {step === 3 ? (
                <div>
                  <h3 className="mb-4 font-semibold text-navy-950">{t("grievanceDesk.verification.title")}</h3>
                  <MockOtp onVerified={submit} />
                </div>
              ) : null}

              <div className="mt-7 flex flex-wrap gap-2">
                {step > 0 ? <button type="button" className="btn-ghost" onClick={() => setStep(step - 1)}>{t("screens.common.back")}</button> : null}
                {step < 3 ? <button type="submit" className="btn-primary">{step === 2 ? t("grievanceDesk.verification.continueToOtp") : t("common.continue")}</button> : null}
              </div>
            </form>
          )}
        </Surface>
      ) : null}

      {view === "detail" && selected ? (
        <GrievanceDetail
          grievance={selected}
          reminderRemarks={reminderRemarks}
          setReminderRemarks={setReminderRemarks}
          additionalDocs={additionalDocs}
          setAdditionalDocs={setAdditionalDocs}
          rating={rating}
          setRating={setRating}
          feedback={feedback}
          setFeedback={setFeedback}
          onBack={() => setView("history")}
          onReminder={() => {
            sendGrievanceReminder(selected.id, reminderRemarks);
            setReminderRemarks("");
          }}
          onUpload={() => {
            addGrievanceDocuments(selected.id, additionalDocs);
            setAdditionalDocs([]);
          }}
          onFeedback={() => {
            submitGrievanceFeedback(selected.id, rating, feedback);
            setFeedback("");
          }}
        />
      ) : null}
    </div>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-xs font-semibold uppercase tracking-wide text-navy-600">{label}</dt><dd className="mt-1 text-sm font-medium text-navy-950">{value}</dd></div>;
}

function DocumentList({ documents, onRemove }: { documents: DocumentMetadata[]; onRemove?: (id: string) => void }) {
  const t = useT();
  if (!documents.length) return <p className="mt-4 text-sm text-navy-600">{t("grievanceDesk.documents.noneAdded")}</p>;
  return (
    <ul className="mt-4 space-y-2">
      {documents.map((document) => (
        <li key={document.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-navy-100 p-3 text-sm">
          <span><strong>{document.name}</strong><span className="ml-2 text-navy-600">{t("grievanceDesk.documents.metadataOnly", { size: Math.max(1, Math.round(document.size / 1024)) })}</span></span>
          {onRemove ? <button type="button" className="font-semibold text-rose-700 underline" onClick={() => onRemove(document.id)}>{t("screens.common.remove")}</button> : null}
        </li>
      ))}
    </ul>
  );
}

type DetailProps = {
  grievance: GrievanceRecord;
  reminderRemarks: string;
  setReminderRemarks: (value: string) => void;
  additionalDocs: DocumentMetadata[];
  setAdditionalDocs: React.Dispatch<React.SetStateAction<DocumentMetadata[]>>;
  rating: number;
  setRating: (value: number) => void;
  feedback: string;
  setFeedback: (value: string) => void;
  onBack: () => void;
  onReminder: () => void;
  onUpload: () => void;
  onFeedback: () => void;
};

function GrievanceDetail(props: DetailProps) {
  const { grievance } = props;
  const t = useT();
  const canRemind = pendingStatuses.has(grievance.status);
  const canFeedback = grievance.status === "resolved" && !grievance.feedback;
  return (
    <div className="space-y-6">
      <button type="button" className="btn-ghost" onClick={props.onBack}>{t("grievanceDesk.detail.backToHistory")}</button>
      <Surface>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">{grievance.registrationNumber}</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-navy-950">{localizeSeed(t, grievance.subject)}</h2>
            <p className="mt-2 text-sm text-navy-700">
              {categoryLabel(t, localizeSeed(t, grievance.category))} ·{" "}
              {subcategoryLabel(t, localizeSeed(t, grievance.subcategory))}
            </p>
          </div>
          <StatusBadge status={statusLabel(t, grievance.status)} />
        </div>
        <dl className="mt-6 grid gap-4 rounded-2xl bg-navy-50 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <ReviewItem label={t("grievanceDesk.detail.acknowledgement")} value={grievance.acknowledgementNumber ?? "—"} />
          <ReviewItem label={t("grievanceDesk.detail.memberId")} value={grievance.memberId} />
          <ReviewItem label={t("grievanceDesk.detail.assignedOffice")} value={officeLabel(t, grievance.office)} />
          <ReviewItem label={t("screens.common.lastUpdated")} value={grievance.updatedOn} />
          {grievance.relatedReference ? <ReviewItem label={t("grievanceDesk.detail.relatedReference")} value={grievance.relatedReference} /> : null}
        </dl>
        <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-navy-800">{localizeSeed(t, grievance.description)}</p>
      </Surface>

      <Surface>
        <h3 className="font-display text-xl font-semibold text-navy-950">{t("grievanceDesk.detail.timelineTitle")}</h3>
        <ol className="mt-5 border-l-2 border-navy-200 pl-6">
          {grievance.events.map((event) => (
            <li key={event.id} className="relative pb-6 last:pb-0">
              <span className="absolute -left-[1.94rem] top-1 size-3 rounded-full bg-navy-700 ring-4 ring-white" aria-hidden="true" />
              <time className="text-xs font-semibold text-navy-600">{event.date}</time>
              <h4 className="font-semibold text-navy-950">{localizeSeed(t, event.title)}</h4>
              <p className="mt-1 text-sm text-navy-700">{localizeSeed(t, event.description)}</p>
            </li>
          ))}
        </ol>
      </Surface>

      <div className="grid gap-6 lg:grid-cols-2">
        <Surface>
          <h3 className="font-semibold text-navy-950">{t("grievanceDesk.reminder.title")}</h3>
          {canRemind ? (
            <>
              <p className="mt-1 text-sm text-navy-700">{t("grievanceDesk.reminder.eligibleBody")}</p>
              <label className="mt-4 block">
                <span className="label">{t("grievanceDesk.reminder.remarks")}</span>
                <textarea className="input min-h-24" value={props.reminderRemarks} onChange={(event) => props.setReminderRemarks(event.target.value)} />
              </label>
              <button type="button" className="btn-primary mt-3" onClick={props.onReminder}>{t("grievanceDesk.reminder.send")}</button>
              <p className="mt-2 text-xs text-navy-600">{t("grievanceDesk.reminder.sentCount", { count: grievance.reminderCount ?? 0 })}</p>
            </>
          ) : <p className="mt-2 text-sm text-navy-700">{t("grievanceDesk.reminder.unavailable")}</p>}
        </Surface>

        <Surface>
          <h3 className="font-semibold text-navy-950">{t("grievanceDesk.documents.additionalTitle")}</h3>
          <p className="mt-1 text-sm text-navy-700">{t("grievanceDesk.documents.additionalBody")}</p>
          <div className="mt-4">
            <DocumentMetadataSelector
              category={t("grievanceDesk.documents.additionalCategory")}
              onAdd={(document) => props.setAdditionalDocs((items) => [...items, document])}
            />
          </div>
          <DocumentList documents={props.additionalDocs} onRemove={(id) => props.setAdditionalDocs((items) => items.filter((item) => item.id !== id))} />
          <button type="button" className="btn-primary mt-4" disabled={!props.additionalDocs.length} onClick={props.onUpload}>{t("grievanceDesk.documents.uploadMetadata")}</button>
          {grievance.documents.length ? <p className="mt-3 text-xs text-navy-600">{t("grievanceDesk.documents.storedCount", { count: grievance.documents.length })}</p> : null}
        </Surface>
      </div>

      {canFeedback ? (
        <Surface>
          <h3 className="font-display text-xl font-semibold text-navy-950">{t("grievanceDesk.feedback.title")}</h3>
          <p className="mt-1 text-sm text-navy-700">{t("grievanceDesk.feedback.body")}</p>
          <form className="mt-5 grid max-w-xl gap-4" onSubmit={(event) => { event.preventDefault(); props.onFeedback(); }}>
            <fieldset>
              <legend className="label">{t("grievanceDesk.feedback.rating")}</legend>
              <div className="flex flex-wrap gap-3">
                {[1, 2, 3, 4, 5].map((value) => (
                  <label key={value} className="flex items-center gap-1 rounded-full border border-navy-200 px-3 py-2">
                    <input type="radio" name="rating" checked={props.rating === value} onChange={() => props.setRating(value)} />
                    <span>{value === 1 ? t("grievanceDesk.feedback.oneStar") : t("grievanceDesk.feedback.stars", { count: value })}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label>
              <span className="label">{t("grievanceDesk.feedback.comments")}</span>
              <textarea className="input min-h-24" value={props.feedback} onChange={(event) => props.setFeedback(event.target.value)} maxLength={500} required />
            </label>
            <button type="submit" className="btn-primary w-fit">{t("grievanceDesk.feedback.submitAndClose")}</button>
          </form>
        </Surface>
      ) : null}
      {grievance.feedback ? (
        <AlertBanner tone="success" title={t("grievanceDesk.feedback.submittedTitle")}>
          {t("grievanceDesk.feedback.submittedBody", {
            rating: grievance.feedback.rating,
            date: grievance.feedback.submittedOn,
            comments: grievance.feedback.comments,
          })}
        </AlertBanner>
      ) : null}
    </div>
  );
}
