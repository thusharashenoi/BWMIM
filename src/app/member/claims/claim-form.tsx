"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MemberIdSelect } from "@/components/member/member-id-select";
import { DocumentMetadataSelector, MockOtp, StatusBadge, StepIndicator } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { formatInr } from "@/lib/utils";
import type { ClaimRecord, ClaimType, DocumentMetadata } from "@/types";

const steps = ["Eligibility", "Claim details", "Bank & documents", "Declaration", "Acknowledgement"];

const typeLabels: Record<ClaimType, string> = {
  "form-19": "PF final settlement",
  "form-10c": "Pension withdrawal / scheme certificate",
  "form-10d": "Monthly pension",
  "form-31": "PF advance",
  "form-13": "PF transfer",
  "death-claim": "Composite death claim",
};

const purposes: Partial<Record<ClaimType, string[]>> = {
  "form-19": ["Cessation of employment", "Retirement", "Permanent disablement"],
  "form-10c": ["Withdrawal benefit", "Scheme certificate"],
  "form-10d": ["Superannuation pension", "Early pension", "Disablement pension", "Widow / widower pension"],
  "form-31": ["Medical treatment", "Housing", "Education", "Marriage", "Natural calamity"],
  "death-claim": ["PF balance (Form 20)", "Monthly pension (Form 10D)", "EDLI insurance (Form 5-IF)", "All applicable benefits"],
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
  const initialDraft = session?.claims.find((claim) => claim.type === type && claim.status === "draft");
  const [step, setStep] = useState(initialDraft?.draftStep ?? 0);
  const [variant, setVariant] = useState<"aadhaar" | "non-aadhaar">(
    initialDraft?.claimVariant === "non-aadhaar" ? "non-aadhaar" : "aadhaar",
  );
  const [purpose, setPurpose] = useState(initialDraft?.purpose ?? purposes[type]?.[0] ?? "");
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
        <PageHeader title="Form 13 — PF transfer" description="PF transfers are handled in the dedicated transfer service." />
        <Surface>
          <AlertBanner tone="info" title="Continue in Transfer PF account">
            Your previous and current member IDs, attestation, declaration, OTP and acknowledgement are handled there.
          </AlertBanner>
          <Link href="/member/transfer" className="btn-primary mt-5">Open transfer service</Link>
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
    { label: "Bank account and IFSC verified", met: session.kyc.bank === "verified" },
    ...(variant === "aadhaar" && !isDeathClaim
      ? [{ label: "Aadhaar and linked mobile verified", met: session.kyc.aadhaar === "verified" }]
      : []),
    ...(type === "form-19" && serviceMonths < 60
      ? [{ label: "PAN verified (service under five years)", met: session.kyc.pan === "verified" }]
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
    type === "form-31" ? "PF advances can be requested from an active member ID." :
    type === "form-19" ? "Final settlement requires a recorded date of exit." :
    type === "form-10c" ? "Withdrawal benefit is available after exit when pensionable service is under 10 years." :
    type === "form-10d" ? "Monthly pension generally requires at least 10 years of pensionable service." :
    "A nominee or family claimant can request PF, pension and EDLI benefits together.";

  const buildRecord = (status: "draft" | "submitted"): ClaimRecord => {
    const now = new Date();
    const date = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    const stamp = String(now.getTime());
    return {
      id: status === "draft" ? draftId : `CLM-${now.getFullYear()}-${stamp.slice(-6)}`,
      type,
      title: `${typeLabels[type]}${purpose ? ` — ${purpose}` : ""}`,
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
            { id: `ce-${stamp}`, date, title: "Claim submitted", description: "Online claim and declaration received.", status: "submitted" },
            { id: `ce-${Number(stamp) + 1}`, date, title: "Eligibility checks started", description: "Member, KYC and bank details are being verified.", status: "under-review" },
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
      setError("This member ID does not currently meet the eligibility and KYC checks.");
      return;
    }
    if (step === 1 && amountRequired && (calculatedAmount <= 0 || calculatedAmount > balance)) {
      setError(`Enter an advance amount between ₹1 and ${formatInr(balance)}.`);
      return;
    }
    if (step === 1 && fields.some((field) => !["reason", "purpose"].includes(field.name) && !details[field.name]?.trim())) {
      setError("Complete all claim-specific fields before continuing.");
      return;
    }
    if (step === 1 && variant === "non-aadhaar" && !isDeathClaim && !details.attestation) {
      setError("Select the employer who will attest the Non-Aadhaar claim.");
      return;
    }
    if (step === 1 && type === "form-10d" && (!details.pensionStart || !details.maritalStatus)) {
      setError("Enter the pension start date and marital status.");
      return;
    }
    if (step === 1 && isDeathClaim && (!details.dateOfDeath || !details.claimantName?.trim())) {
      setError("Enter the date of death and claimant name.");
      return;
    }
    if (step === 2 && !bankConfirmed) {
      setError("Confirm the verified bank account before continuing.");
      return;
    }
    setError("");
    setStep((value) => Math.min(value + 1, 3));
  };

  const submit = () => {
    if (!accepted) {
      setError("Accept the declaration before submitting.");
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
      <Breadcrumbs items={[{ href: "/member/claims", label: "Claims" }, { label: typeLabels[type] }]} />
      <PageHeader title={title} description={description} />
      <StepIndicator steps={steps} current={step} />
      {error ? <AlertBanner tone="danger" title="Check required" className="mb-5">{error}</AlertBanner> : null}

      {step === 0 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Check eligibility</h2>
          {!isDeathClaim && type !== "form-10d" ? (
            <fieldset className="mt-5">
              <legend className="label">Composite Claim Form route</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {(["aadhaar", "non-aadhaar"] as const).map((choice) => (
                  <label key={choice} className="flex cursor-pointer gap-3 rounded-2xl border border-navy-100 p-4">
                    <input type="radio" name="variant" checked={variant === choice} onChange={() => setVariant(choice)} />
                    <span><strong className="block capitalize">{choice.replace("-", " ")}</strong><span className="text-xs text-navy-600">{choice === "aadhaar" ? "Online OTP authorization" : "Employer attestation route"}</span></span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}
          <div className="mt-5 max-w-xl"><MemberIdSelect /></div>
          <div className="mt-5 rounded-2xl bg-navy-50 p-4">
            <p className="font-semibold">{account.establishmentName}</p>
            <p className="mt-1 break-all text-sm text-navy-700">{account.memberId}</p>
            <p className="mt-2 text-sm">{account.isCurrent ? "Active employment" : `Exited ${account.dateOfExit}`} · {serviceMonths} months pensionable service</p>
          </div>
          <p className="mt-4 text-sm text-navy-700">{eligibilityMessage}</p>
          <ul className="mt-4 grid gap-2 text-sm" aria-label="Eligibility results">
            <li className={accountEligible ? "text-emerald-800" : "text-rose-700"}>{accountEligible ? "✓" : "×"} Service eligibility</li>
            {kycChecks.map((check) => <li key={check.label} className={check.met ? "text-emerald-800" : "text-rose-700"}>{check.met ? "✓" : "×"} {check.label}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-primary" onClick={next} disabled={!eligible}>Continue</button><button type="button" className="btn-ghost" onClick={saveDraft}>Save draft</button></div>
        </Surface>
      ) : null}

      {step === 1 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Tell us what you need</h2>
          {purposes[type] ? <label className="mt-5 block"><span className="label">Claim purpose / benefit</span><select className="input" value={purpose} onChange={(event) => setPurpose(event.target.value)}>{purposes[type]?.map((item) => <option key={item}>{item}</option>)}</select></label> : null}
          {amountRequired ? <label className="mt-4 block"><span className="label">Amount requested (₹)</span><input className="input" inputMode="decimal" min="1" max={balance} type="number" value={amount} onChange={(event) => setAmount(event.target.value)} /><span className="mt-1 block text-xs text-navy-600">Available PF balance shown for this mock: {formatInr(balance)}. Final eligibility depends on purpose rules.</span></label> : null}
          {fields.filter((field) => !["reason", "purpose"].includes(field.name)).map((field) => <label className="mt-4 block" key={field.name}><span className="label">{field.label}</span>{field.options ? <select className="input" value={details[field.name] ?? ""} onChange={(event) => setDetails({ ...details, [field.name]: event.target.value })}><option value="">Select</option>{field.options.map((option) => <option key={option}>{option}</option>)}</select> : <input className="input" type={field.type ?? "text"} value={details[field.name] ?? ""} onChange={(event) => setDetails({ ...details, [field.name]: event.target.value })} />}</label>)}
          {variant === "non-aadhaar" && !isDeathClaim ? <label className="mt-4 block"><span className="label">Employer attestation</span><select className="input" value={details.attestation ?? ""} onChange={(event) => setDetails({ ...details, attestation: event.target.value })}><option value="">Select attesting employer</option><option>Present employer</option><option>Previous employer</option></select></label> : null}
          {type === "form-10d" ? <div className="mt-4 grid gap-4 sm:grid-cols-2"><label><span className="label">Pension start date</span><input className="input" type="date" value={details.pensionStart ?? ""} onChange={(event) => setDetails({ ...details, pensionStart: event.target.value })} /></label><label><span className="label">Marital status</span><select className="input" value={details.maritalStatus ?? ""} onChange={(event) => setDetails({ ...details, maritalStatus: event.target.value })}><option value="">Select</option><option>Married</option><option>Unmarried</option><option>Widowed</option></select></label></div> : null}
          {isDeathClaim ? <div className="mt-4 grid gap-4 sm:grid-cols-2"><label><span className="label">Date of death</span><input className="input" type="date" value={details.dateOfDeath ?? ""} onChange={(event) => setDetails({ ...details, dateOfDeath: event.target.value })} /></label><label><span className="label">Claimant name</span><input className="input" value={details.claimantName ?? ""} onChange={(event) => setDetails({ ...details, claimantName: event.target.value })} /></label></div> : null}
          {!amountRequired && calculatedAmount > 0 ? <p className="mt-4 rounded-2xl bg-navy-50 p-4 text-sm">Indicative amount from the selected account: <strong>{formatInr(calculatedAmount)}</strong></p> : null}
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(0)}>Back</button><button type="button" className="btn-primary" onClick={next}>Continue</button><button type="button" className="btn-ghost" onClick={saveDraft}>Save draft</button></div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Confirm bank and documents</h2>
          <dl className="mt-5 grid gap-3 rounded-2xl bg-navy-50 p-4 text-sm sm:grid-cols-3"><div><dt className="text-navy-600">Bank</dt><dd className="font-semibold">{session.profile.bankName}</dd></div><div><dt className="text-navy-600">Account</dt><dd className="font-semibold">{session.profile.accountNumber}</dd></div><div><dt className="text-navy-600">IFSC</dt><dd className="font-semibold">{session.profile.ifsc}</dd></div></dl>
          <label className="mt-4 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input className="mt-1" type="checkbox" checked={bankConfirmed} onChange={(event) => setBankConfirmed(event.target.checked)} /><span>I confirm this verified bank account can receive the benefit.</span></label>
          <div className="mt-5"><DocumentMetadataSelector category={isDeathClaim ? "Death certificate / claimant proof" : variant === "non-aadhaar" ? "Composite claim supporting document" : "Supporting document (optional)"} onAdd={(document) => setDocuments([...documents, document])} /></div>
          {documents.length ? <ul className="mt-3 grid gap-2 text-sm">{documents.map((document) => <li key={document.id} className="flex justify-between gap-3 rounded-xl border border-navy-100 px-3 py-2"><span className="truncate">{document.name}</span><button type="button" className="font-semibold text-rose-700" onClick={() => setDocuments(documents.filter((item) => item.id !== document.id))}>Remove</button></li>)}</ul> : null}
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(1)}>Back</button><button type="button" className="btn-primary" onClick={next}>Review declaration</button><button type="button" className="btn-ghost" onClick={saveDraft}>Save draft</button></div>
        </Surface>
      ) : null}

      {step === 3 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Review and declare</h2>
          <div className="mt-5 rounded-2xl bg-navy-50 p-4 text-sm"><p><strong>{typeLabels[type]}</strong> · {purpose}</p><p className="mt-1">Member ID: {account.memberId}</p>{calculatedAmount > 0 ? <p className="mt-1">Amount: {formatInr(calculatedAmount)}</p> : null}<p className="mt-1">Documents: {documents.length}</p></div>
          <label className="mt-4 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input className="mt-1" type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} /><span>I declare that the information provided is correct and authorize EPFO to verify and process this mock claim.</span></label>
          <div className="mt-5">{variant === "aadhaar" && !isDeathClaim ? <MockOtp onVerified={submit} /> : <button type="button" className="btn-primary" onClick={submit}>Submit claim</button>}</div>
          <button type="button" className="btn-ghost mt-4" onClick={() => setStep(2)}>Back</button>
        </Surface>
      ) : null}

      {step === 4 && submitted ? (
        <Surface>
          <StatusBadge status={submitted.status} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy-950">Claim received</h2>
          <p className="mt-2 text-navy-700">Acknowledgement: <strong>{submitted.acknowledgementNumber}</strong></p>
          <p className="mt-1 text-sm text-navy-600">We have stored this mock submission and added an alert to your account.</p>
          <div className="mt-6 flex flex-wrap gap-2"><Link href={`/member/claims/track?claim=${submitted.id}`} className="btn-primary">Track this claim</Link><Link href="/member/passbook" className="btn-ghost">View passbook</Link><button type="button" className="btn-ghost" onClick={() => router.push("/member/claims")}>Back to claims</button></div>
        </Surface>
      ) : null}
    </div>
  );
}
