"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MemberIdSelect } from "@/components/member/member-id-select";
import { DocumentMetadataSelector, MockOtp, StatusBadge, StepIndicator } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { screensEnClaims } from "@/lib/i18n/screens/en-claims";
import { formatInr } from "@/lib/utils";
import type { ClaimRecord, ClaimType, DocumentMetadata } from "@/types";

const typeLabelKeys: Record<ClaimType, string> = {
  "form-19": "screens.claims.types.form-19",
  "form-10c": "screens.claims.types.form-10c",
  "form-10d": "screens.claims.types.form-10d",
  "form-31": "screens.claims.types.form-31",
  "form-13": "screens.claims.types.form-13",
  "death-claim": "screens.claims.types.death-claim",
};

const purposes: Partial<Record<ClaimType, { value: string; key: string }[]>> = {
  "form-19": [
    { value: "Cessation of employment", key: "screens.claims.purposes.cessation" },
    { value: "Retirement", key: "screens.claims.purposes.retirement" },
    { value: "Permanent disablement", key: "screens.claims.purposes.disablement" },
  ],
  "form-10c": [
    { value: "Withdrawal benefit", key: "screens.claims.purposes.withdrawalBenefit" },
    { value: "Scheme certificate", key: "screens.claims.purposes.schemeCertificate" },
  ],
  "form-10d": [
    { value: "Superannuation pension", key: "screens.claims.purposes.superannuationPension" },
    { value: "Early pension", key: "screens.claims.purposes.earlyPension" },
    { value: "Disablement pension", key: "screens.claims.purposes.disablementPension" },
    { value: "Widow / widower pension", key: "screens.claims.purposes.widowPension" },
  ],
  "form-31": [
    { value: "Medical treatment", key: "screens.claims.purposes.medicalTreatment" },
    { value: "Housing", key: "screens.claims.purposes.housing" },
    { value: "Education", key: "screens.claims.purposes.education" },
    { value: "Marriage", key: "screens.claims.purposes.marriage" },
    { value: "Natural calamity", key: "screens.claims.purposes.naturalCalamity" },
  ],
  "death-claim": [
    { value: "PF balance (Form 20)", key: "screens.claims.purposes.pfBalance" },
    { value: "Monthly pension (Form 10D)", key: "screens.claims.purposes.monthlyPension" },
    { value: "EDLI insurance (Form 5-IF)", key: "screens.claims.purposes.edliInsurance" },
    { value: "All applicable benefits", key: "screens.claims.purposes.allBenefits" },
  ],
};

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
  const { session, addClaim, saveClaim } = useAuth();
  const router = useRouter();
  const t = useT();
  const steps = [
    t("screens.claims.form.steps.eligibility"),
    t("screens.claims.form.steps.claimDetails"),
    t("screens.claims.form.steps.bankDocuments"),
    t("screens.claims.form.steps.declaration"),
    t("screens.claims.form.steps.acknowledgement"),
  ];
  const initialDraft = session?.claims.find((claim) => claim.type === type && claim.status === "draft");
  const [step, setStep] = useState(initialDraft?.draftStep ?? 0);
  const [variant, setVariant] = useState<"aadhaar" | "non-aadhaar">(
    initialDraft?.claimVariant === "non-aadhaar" ? "non-aadhaar" : "aadhaar",
  );
  const [purpose, setPurpose] = useState(initialDraft?.purpose ?? purposes[type]?.[0]?.value ?? "");
  const [amount, setAmount] = useState(initialDraft?.amount ? String(initialDraft.amount) : "");
  const [details, setDetails] = useState<Record<string, string>>(initialDraft?.details ?? {});
  const [documents, setDocuments] = useState<DocumentMetadata[]>(initialDraft?.documents ?? []);
  const [bankConfirmed, setBankConfirmed] = useState(initialDraft?.bankConfirmed ?? false);
  const [accepted, setAccepted] = useState(initialDraft?.declarationAccepted ?? false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<ClaimRecord | null>(null);
  const [draftId] = useState(initialDraft?.id ?? `DRAFT-${type.toUpperCase()}-${Date.now()}`);

  if (!session) return null;

  if (type === "form-13") {
    return (
      <div>
        <PageHeader title={t("screens.claims.form.transfer.title")} description={t("screens.claims.form.transfer.description")} />
        <Surface>
          <AlertBanner tone="info" title={t("screens.claims.form.transfer.bannerTitle")}>
            {t("screens.claims.form.transfer.bannerBody")}
          </AlertBanner>
          <Link href="/member/transfer" className="btn-primary mt-5">{t("screens.claims.form.transfer.action")}</Link>
        </Surface>
      </div>
    );
  }

  const account = session.accounts.find((item) => item.memberId === session.selectedMemberId) ?? session.accounts[0];
  const service = session.serviceHistory?.find((item) => item.memberId === account.memberId);
  const balance = account.employeeShare + account.employerShare + account.interest;
  const serviceMonths = service?.pensionableServiceMonths ?? 0;
  const isDeathClaim = type === "death-claim";
  const kycChecks = [
    { label: t("screens.claims.form.eligibility.bankVerified"), met: session.kyc.bank === "verified" },
    ...(variant === "aadhaar" && !isDeathClaim
      ? [{ label: t("screens.claims.form.eligibility.aadhaarVerified"), met: session.kyc.aadhaar === "verified" }]
      : []),
    ...(type === "form-19" && serviceMonths < 60
      ? [{ label: t("screens.claims.form.eligibility.panVerified"), met: session.kyc.pan === "verified" }]
      : []),
  ];
  const accountEligible =
    isDeathClaim ||
    (type === "form-31" && account.isCurrent) ||
    (type === "form-19" && !account.isCurrent) ||
    (type === "form-10c" && !account.isCurrent && serviceMonths < 120) ||
    (type === "form-10d" && serviceMonths >= 120);
  const eligible = accountEligible && kycChecks.every((check) => check.met);
  const calculatedAmount =
    type === "form-19" ? balance :
    type === "form-10c" ? (purpose === "Scheme certificate" ? 0 : account.pensionShare) :
    isDeathClaim ? balance + account.pensionShare :
    type === "form-31" ? Number(amount) || 0 : 0;
  const amountRequired = type === "form-31";

  const eligibilityMessage =
    type === "form-31" ? t("screens.claims.form.eligibility.messages.form31") :
    type === "form-19" ? t("screens.claims.form.eligibility.messages.form19") :
    type === "form-10c" ? t("screens.claims.form.eligibility.messages.form10c") :
    type === "form-10d" ? t("screens.claims.form.eligibility.messages.form10d") :
    t("screens.claims.form.eligibility.messages.death");
  const purposeKey = purposes[type]?.find((item) => item.value === purpose)?.key;
  const displayTitle = purpose
    ? t("screens.claims.titleWithPurpose", { type: t(typeLabelKeys[type]), purpose: purposeKey ? t(purposeKey) : purpose })
    : t(typeLabelKeys[type]);

  const buildRecord = (status: "draft" | "submitted"): ClaimRecord => {
    const now = new Date();
    const date = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const stamp = String(now.getTime());
    return {
      id: status === "draft" ? draftId : `CLM-${now.getFullYear()}-${stamp.slice(-6)}`,
      type,
      title: `${screensEnClaims.claims.types[type]}${purpose ? ` — ${purpose}` : ""}`,
      amount: calculatedAmount,
      status,
      submittedOn: status === "draft" ? (initialDraft?.submittedOn ?? date) : date,
      lastUpdated: date,
      memberId: account.memberId,
      purpose,
      claimVariant: isDeathClaim ? "death" : type === "form-10d" ? "pension" : variant,
      benefitChoice: type === "form-10c"
        ? (purpose === "Scheme certificate" ? "scheme-certificate" : "withdrawal-benefit")
        : undefined,
      details,
      bankConfirmed,
      declarationAccepted: accepted,
      draftStep: status === "draft" ? step : undefined,
      documents,
      acknowledgementNumber: status === "submitted" ? `ACK-CLM-${stamp.slice(-10)}` : undefined,
      events: status === "submitted"
        ? [
            { id: `ce-${stamp}`, date, title: screensEnClaims.claims.events.submittedTitle, description: screensEnClaims.claims.events.submittedBody, status: "submitted" },
            { id: `ce-${Number(stamp) + 1}`, date, title: screensEnClaims.claims.events.checksTitle, description: screensEnClaims.claims.events.checksBody, status: "under-review" },
          ]
        : [],
    };
  };

  const saveDraft = () => {
    saveClaim(buildRecord("draft"));
    setError("");
  };

  const next = () => {
    if (step === 0 && !eligible) {
      setError(t("screens.claims.form.errors.eligibility"));
      return;
    }
    if (step === 1 && amountRequired && (calculatedAmount <= 0 || calculatedAmount > balance)) {
      setError(t("screens.claims.form.errors.amount", { balance: formatInr(balance) }));
      return;
    }
    if (step === 1 && fields.some((field) => !["reason", "purpose"].includes(field.name) && !details[field.name]?.trim())) {
      setError(t("screens.claims.form.errors.fields"));
      return;
    }
    if (step === 1 && variant === "non-aadhaar" && !isDeathClaim && !details.attestation) {
      setError(t("screens.claims.form.errors.attestation"));
      return;
    }
    if (step === 1 && type === "form-10d" && (!details.pensionStart || !details.maritalStatus)) {
      setError(t("screens.claims.form.errors.pension"));
      return;
    }
    if (step === 1 && isDeathClaim && (!details.dateOfDeath || !details.claimantName?.trim())) {
      setError(t("screens.claims.form.errors.death"));
      return;
    }
    if (step === 2 && !bankConfirmed) {
      setError(t("screens.claims.form.errors.bank"));
      return;
    }
    setError("");
    setStep((value) => Math.min(value + 1, 3));
  };

  const submit = () => {
    if (!accepted) {
      setError(t("screens.claims.form.errors.declaration"));
      return;
    }
    const record = buildRecord("submitted");
    addClaim(record);
    setSubmitted(record);
    setStep(4);
    setError("");
  };

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/claims", label: t("member.pages.claimsTitle") }, { label: t(typeLabelKeys[type]) }]} />
      <PageHeader title={title} description={description} />
      <StepIndicator steps={steps} current={step} />
      {error ? <AlertBanner tone="danger" title={t("screens.claims.form.errors.title")} className="mb-5">{error}</AlertBanner> : null}

      {step === 0 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.claims.form.eligibility.title")}</h2>
          {!isDeathClaim && type !== "form-10d" ? (
            <fieldset className="mt-5">
              <legend className="label">{t("screens.claims.form.eligibility.route")}</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {(["aadhaar", "non-aadhaar"] as const).map((choice) => (
                  <label key={choice} className="flex cursor-pointer gap-3 rounded-2xl border border-navy-100 p-4">
                    <input type="radio" name="variant" checked={variant === choice} onChange={() => setVariant(choice)} />
                    <span><strong className="block">{choice === "aadhaar" ? t("screens.claims.form.eligibility.aadhaar") : t("screens.claims.form.eligibility.nonAadhaar")}</strong><span className="text-xs text-navy-600">{choice === "aadhaar" ? t("screens.claims.form.eligibility.aadhaarHint") : t("screens.claims.form.eligibility.nonAadhaarHint")}</span></span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}
          <div className="mt-5 max-w-xl"><MemberIdSelect /></div>
          <div className="mt-5 rounded-2xl bg-navy-50 p-4">
            <p className="font-semibold">{account.establishmentName}</p>
            <p className="mt-1 break-all text-sm text-navy-700">{account.memberId}</p>
            <p className="mt-2 text-sm">{account.isCurrent ? t("screens.claims.form.eligibility.activeEmployment") : t("screens.claims.form.eligibility.exitedEmployment", { date: account.dateOfExit ?? "" })} · {t("screens.claims.form.eligibility.serviceMonths", { months: serviceMonths })}</p>
          </div>
          <p className="mt-4 text-sm text-navy-700">{eligibilityMessage}</p>
          <ul className="mt-4 grid gap-2 text-sm" aria-label={t("screens.claims.form.eligibility.resultsAria")}>
            <li className={accountEligible ? "text-emerald-800" : "text-rose-700"}>{accountEligible ? "✓" : "×"} {t("screens.claims.form.eligibility.serviceEligibility")}</li>
            {kycChecks.map((check) => <li key={check.label} className={check.met ? "text-emerald-800" : "text-rose-700"}>{check.met ? "✓" : "×"} {check.label}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-primary" onClick={next} disabled={!eligible}>{t("common.continue")}</button><button type="button" className="btn-ghost" onClick={saveDraft}>{t("screens.common.saveDraft")}</button></div>
        </Surface>
      ) : null}

      {step === 1 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.claims.form.details.title")}</h2>
          {purposes[type] ? <label className="mt-5 block"><span className="label">{t("screens.claims.form.details.purposeLabel")}</span><select className="input" value={purpose} onChange={(event) => setPurpose(event.target.value)}>{purposes[type]?.map((item) => <option key={item.value} value={item.value}>{t(item.key)}</option>)}</select></label> : null}
          {amountRequired ? <label className="mt-4 block"><span className="label">{t("screens.claims.form.details.amountRequested")}</span><input className="input" inputMode="decimal" min="1" max={balance} type="number" value={amount} onChange={(event) => setAmount(event.target.value)} /><span className="mt-1 block text-xs text-navy-600">{t("screens.claims.form.details.balanceHint", { balance: formatInr(balance) })}</span></label> : null}
          {fields.filter((field) => !["reason", "purpose"].includes(field.name)).map((field) => <label className="mt-4 block" key={field.name}><span className="label">{field.label}</span>{field.options ? <select className="input" value={details[field.name] ?? ""} onChange={(event) => setDetails({ ...details, [field.name]: event.target.value })}><option value="">{t("screens.claims.form.details.select")}</option>{field.options.map((option) => <option key={option}>{option}</option>)}</select> : <input className="input" type={field.type ?? "text"} value={details[field.name] ?? ""} onChange={(event) => setDetails({ ...details, [field.name]: event.target.value })} />}</label>)}
          {variant === "non-aadhaar" && !isDeathClaim ? <label className="mt-4 block"><span className="label">{t("screens.claims.form.details.employerAttestation")}</span><select className="input" value={details.attestation ?? ""} onChange={(event) => setDetails({ ...details, attestation: event.target.value })}><option value="">{t("screens.claims.form.details.selectEmployer")}</option><option value="Present employer">{t("screens.claims.form.details.presentEmployer")}</option><option value="Previous employer">{t("screens.claims.form.details.previousEmployer")}</option></select></label> : null}
          {type === "form-10d" ? <div className="mt-4 grid gap-4 sm:grid-cols-2"><label><span className="label">{t("screens.claims.form.details.pensionStartDate")}</span><input className="input" type="date" value={details.pensionStart ?? ""} onChange={(event) => setDetails({ ...details, pensionStart: event.target.value })} /></label><label><span className="label">{t("screens.claims.form.details.maritalStatus")}</span><select className="input" value={details.maritalStatus ?? ""} onChange={(event) => setDetails({ ...details, maritalStatus: event.target.value })}><option value="">{t("screens.claims.form.details.select")}</option><option value="Married">{t("screens.claims.form.details.married")}</option><option value="Unmarried">{t("screens.claims.form.details.unmarried")}</option><option value="Widowed">{t("screens.claims.form.details.widowed")}</option></select></label></div> : null}
          {isDeathClaim ? <div className="mt-4 grid gap-4 sm:grid-cols-2"><label><span className="label">{t("screens.claims.form.details.dateOfDeath")}</span><input className="input" type="date" value={details.dateOfDeath ?? ""} onChange={(event) => setDetails({ ...details, dateOfDeath: event.target.value })} /></label><label><span className="label">{t("screens.claims.form.details.claimantName")}</span><input className="input" value={details.claimantName ?? ""} onChange={(event) => setDetails({ ...details, claimantName: event.target.value })} /></label></div> : null}
          {!amountRequired && calculatedAmount > 0 ? <p className="mt-4 rounded-2xl bg-navy-50 p-4 text-sm">{t("screens.claims.form.details.indicativeAmount", { amount: formatInr(calculatedAmount) })}</p> : null}
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(0)}>{t("screens.common.back")}</button><button type="button" className="btn-primary" onClick={next}>{t("common.continue")}</button><button type="button" className="btn-ghost" onClick={saveDraft}>{t("screens.common.saveDraft")}</button></div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.claims.form.bank.title")}</h2>
          <dl className="mt-5 grid gap-3 rounded-2xl bg-navy-50 p-4 text-sm sm:grid-cols-3"><div><dt className="text-navy-600">{t("screens.claims.form.bank.bank")}</dt><dd className="font-semibold">{session.profile.bankName}</dd></div><div><dt className="text-navy-600">{t("screens.claims.form.bank.account")}</dt><dd className="font-semibold">{session.profile.accountNumber}</dd></div><div><dt className="text-navy-600">IFSC</dt><dd className="font-semibold">{session.profile.ifsc}</dd></div></dl>
          <label className="mt-4 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input className="mt-1" type="checkbox" checked={bankConfirmed} onChange={(event) => setBankConfirmed(event.target.checked)} /><span>{t("screens.claims.form.bank.confirmation")}</span></label>
          <div className="mt-5"><DocumentMetadataSelector category={isDeathClaim ? t("screens.claims.form.bank.deathDocument") : variant === "non-aadhaar" ? t("screens.claims.form.bank.compositeDocument") : t("screens.claims.form.bank.optionalDocument")} onAdd={(document) => setDocuments([...documents, document])} /></div>
          {documents.length ? <ul className="mt-3 grid gap-2 text-sm">{documents.map((document) => <li key={document.id} className="flex justify-between gap-3 rounded-xl border border-navy-100 px-3 py-2"><span className="truncate">{document.name}</span><button type="button" className="font-semibold text-rose-700" onClick={() => setDocuments(documents.filter((item) => item.id !== document.id))}>{t("screens.common.remove")}</button></li>)}</ul> : null}
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(1)}>{t("screens.common.back")}</button><button type="button" className="btn-primary" onClick={next}>{t("screens.claims.form.bank.reviewDeclaration")}</button><button type="button" className="btn-ghost" onClick={saveDraft}>{t("screens.common.saveDraft")}</button></div>
        </Surface>
      ) : null}

      {step === 3 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.claims.form.review.title")}</h2>
          <div className="mt-5 rounded-2xl bg-navy-50 p-4 text-sm"><p><strong>{displayTitle}</strong></p><p className="mt-1">{t("screens.claims.form.review.memberId", { memberId: account.memberId })}</p>{calculatedAmount > 0 ? <p className="mt-1">{t("screens.claims.form.review.amount", { amount: formatInr(calculatedAmount) })}</p> : null}<p className="mt-1">{t("screens.claims.form.review.documentCount", { count: documents.length })}</p></div>
          <label className="mt-4 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input className="mt-1" type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>{t("screens.claims.form.review.declaration")}</span></label>
          <div className="mt-5">{variant === "aadhaar" && !isDeathClaim ? <MockOtp onVerified={submit} /> : <button type="button" className="btn-primary" onClick={submit}>{t("screens.claims.form.review.submitClaim")}</button>}</div>
          <button type="button" className="btn-ghost mt-4" onClick={() => setStep(2)}>{t("screens.common.back")}</button>
        </Surface>
      ) : null}

      {step === 4 && submitted ? (
        <Surface>
          <StatusBadge status={submitted.status} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy-950">{t("screens.claims.form.success.title")}</h2>
          <p className="mt-2 text-navy-700">{t("screens.claims.form.success.acknowledgement", { number: submitted.acknowledgementNumber ?? "" })}</p>
          <p className="mt-1 text-sm text-navy-600">{t("screens.claims.form.success.body")}</p>
          <div className="mt-6 flex flex-wrap gap-2"><Link href={`/member/claims/track?claim=${submitted.id}`} className="btn-primary">{t("screens.claims.form.success.track")}</Link><Link href="/member/passbook" className="btn-ghost">{t("screens.claims.form.success.passbook")}</Link><button type="button" className="btn-ghost" onClick={() => router.push("/member/claims")}>{t("screens.claims.form.success.back")}</button></div>
        </Surface>
      ) : null}
    </div>
  );
}
