"use client";

import { useEffect, useRef, useState } from "react";
import { MockOtp, StatusBadge, StepIndicator } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import type { FamilyMember, NominationRecord, Nominee, WorkflowEvent } from "@/types";

const steps = ["Profile check", "Family details", "EPF & EPS nominees", "Review & e-sign", "Acknowledgement"];
const EPS_FAMILY_RELATIONS = ["wife", "husband", "spouse", "son", "daughter", "child"];

const blankFamily = (): FamilyMember => ({
  id: `family-${Date.now()}`,
  name: "",
  relation: "",
  dob: "",
  dependent: true,
});

const blankNominee = (): Nominee => ({
  id: `nominee-${Date.now()}`,
  name: "",
  relation: "",
  dob: "",
  share: 0,
  aadhaarLastFour: "",
});

function isMinor(dob: string) {
  if (!dob) return false;
  const birth = new Date(`${dob}T00:00:00`);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const beforeBirthday =
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());
  if (beforeBirthday) age -= 1;
  return age < 18;
}

function displayDate() {
  return new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default function NominationPage() {
  const { session, saveNomination } = useAuth();
  const t = useT();
  const source = session?.nomination;
  const [draft, setDraft] = useState<NominationRecord>(() => source ?? {
    hasFamily: null,
    family: [],
    nominees: session?.nominees ?? [],
    status: "not-started",
    epsNomineeId: null,
    draftStep: 0,
    declarationAccepted: false,
    events: [],
  });
  const [step, setStep] = useState(() => source?.status === "e-signed" ? 4 : Math.min(source?.draftStep ?? 0, 3));
  const [profileAccepted, setProfileAccepted] = useState(false);
  const [familyForm, setFamilyForm] = useState<FamilyMember | null>(null);
  const [nomineeForm, setNomineeForm] = useState<Nominee | null>(null);
  const [formError, setFormError] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const errorRef = useRef<HTMLDivElement>(null);
  const hydratedRef = useRef(Boolean(session));

  useEffect(() => {
    if (!session || hydratedRef.current) return;
    const nomination = session.nomination ?? {
      hasFamily: null,
      family: [],
      nominees: session.nominees,
      status: "not-started" as const,
      epsNomineeId: null,
      draftStep: 0,
      declarationAccepted: false,
      events: [],
    };
    setDraft(nomination);
    setStep(nomination.status === "e-signed" ? 4 : Math.min(nomination.draftStep ?? 0, 3));
    hydratedRef.current = true;
  }, [session]);

  if (!session) return null;

  const total = draft.nominees.reduce((sum, nominee) => sum + (Number(nominee.share) || 0), 0);
  const epsFamily = draft.hasFamily
    ? draft.family.filter((member) => EPS_FAMILY_RELATIONS.includes(member.relation.toLowerCase()))
    : [];
  const profileComplete = Boolean(
    session.profile.name &&
    session.profile.dateOfBirth &&
    session.profile.mobile &&
    session.profile.aadhaar &&
    session.kyc.aadhaar === "verified",
  );

  const showErrors = (messages: string[]) => {
    setErrors(messages);
    window.requestAnimationFrame(() => errorRef.current?.focus());
  };

  const persist = (
    next: NominationRecord,
    nextStep: number,
    eventTitle = "Draft saved",
    eventDescription = "Nomination details were saved for later.",
  ) => {
    const date = displayDate();
    const event: WorkflowEvent = {
      id: `nomination-event-${Date.now()}`,
      date,
      title: eventTitle,
      description: eventDescription,
      status: next.status === "e-signed" ? "completed" : "draft",
    };
    const saved = {
      ...next,
      status: next.status === "not-started" ? "draft" as const : next.status,
      lastUpdated: date,
      draftStep: nextStep,
      events: [...(next.events ?? []), event],
    };
    setDraft(saved);
    saveNomination(saved);
  };

  const saveDraft = () => {
    persist({ ...draft, status: draft.status === "e-signed" ? "draft" : draft.status }, step);
    setErrors([]);
  };

  const validateProfile = () => {
    const nextErrors: string[] = [];
    if (!profileComplete) nextErrors.push("Complete and verify your name, date of birth, mobile and Aadhaar in Profile first.");
    if (!profileAccepted) nextErrors.push("Confirm that the profile details shown are correct.");
    if (nextErrors.length) return showErrors(nextErrors);
    setErrors([]);
    persist(draft, 1, "Profile confirmed", "Member profile and Aadhaar verification were confirmed.");
    setStep(1);
  };

  const validateFamily = () => {
    const nextErrors: string[] = [];
    if (draft.hasFamily === null) nextErrors.push("Declare whether you currently have a family.");
    if (draft.hasFamily && draft.family.length === 0) nextErrors.push("Add at least one family member.");
    if (nextErrors.length) return showErrors(nextErrors);
    setErrors([]);
    persist(draft, 2, "Family declaration saved", draft.hasFamily ? "Family member details were saved." : "Member declared that they have no family.");
    setStep(2);
  };

  const nomineeErrors = () => {
    const nextErrors: string[] = [];
    if (!draft.nominees.length) nextErrors.push("Add at least one EPF nominee.");
    if (total !== 100) nextErrors.push(`EPF nominee shares must total exactly 100%. Current total: ${total}%.`);
    draft.nominees.forEach((nominee) => {
      if (!nominee.name || !nominee.relation || !nominee.dob) nextErrors.push(`Complete all details for ${nominee.name || "an EPF nominee"}.`);
      if (!/^\d{4}$/.test(nominee.aadhaarLastFour ?? "")) nextErrors.push(`Enter exactly four Aadhaar digits for ${nominee.name || "each nominee"}.`);
      if (draft.hasFamily && (!nominee.familyMemberId || !draft.family.some((member) => member.id === nominee.familyMemberId))) {
        nextErrors.push(`${nominee.name || "Each nominee"} must be selected from the declared family.`);
      }
      if (isMinor(nominee.dob) && (!nominee.guardianName || !nominee.guardianRelation || !nominee.guardianAddress)) {
        nextErrors.push(`Add guardian name, relationship and address for minor nominee ${nominee.name || ""}.`);
      }
    });
    if (epsFamily.length === 0 && !draft.epsNomineeId) nextErrors.push("Select one EPS nominee because no eligible EPS spouse or child is listed.");
    if (draft.epsNomineeId && !draft.nominees.some((nominee) => nominee.id === draft.epsNomineeId)) nextErrors.push("Select a valid EPS nominee.");
    return [...new Set(nextErrors)];
  };

  const validateNominees = () => {
    const nextErrors = nomineeErrors();
    if (nextErrors.length) return showErrors(nextErrors);
    setErrors([]);
    persist({ ...draft, status: "pending-esign" }, 3, "Nomination ready for e-sign", "EPF allocation and EPS information passed validation.");
    setStep(3);
  };

  const saveFamilyMember = () => {
    if (!familyForm) return;
    if (!familyForm.name.trim() || !familyForm.relation.trim() || !familyForm.dob) {
      setFormError("Enter the family member's name, relationship and date of birth.");
      return;
    }
    const family = draft.family.some((member) => member.id === familyForm.id)
      ? draft.family.map((member) => member.id === familyForm.id ? familyForm : member)
      : [...draft.family, familyForm];
    setDraft({ ...draft, family });
    setFamilyForm(null);
    setFormError("");
  };

  const removeFamilyMember = (id: string) => {
    const removedNomineeIds = draft.nominees.filter((nominee) => nominee.familyMemberId === id).map((nominee) => nominee.id);
    setDraft({
      ...draft,
      family: draft.family.filter((member) => member.id !== id),
      nominees: draft.nominees.filter((nominee) => nominee.familyMemberId !== id),
      epsNomineeId: removedNomineeIds.includes(draft.epsNomineeId ?? "") ? null : draft.epsNomineeId,
    });
  };

  const selectFamilyNominee = (familyMemberId: string) => {
    const member = draft.family.find((item) => item.id === familyMemberId);
    if (!nomineeForm) return;
    setNomineeForm(member ? {
      ...nomineeForm,
      familyMemberId,
      name: member.name,
      relation: member.relation,
      dob: member.dob,
    } : { ...nomineeForm, familyMemberId: undefined, name: "", relation: "", dob: "" });
  };

  const saveNomineeMember = () => {
    if (!nomineeForm) return;
    if (!nomineeForm.name.trim() || !nomineeForm.relation.trim() || !nomineeForm.dob) {
      setFormError("Enter the nominee's name, relationship and date of birth.");
      return;
    }
    if (!/^\d{4}$/.test(nomineeForm.aadhaarLastFour ?? "")) {
      setFormError("Aadhaar last four must contain exactly four digits.");
      return;
    }
    if (nomineeForm.share <= 0 || nomineeForm.share > 100) {
      setFormError("Share must be more than 0 and no more than 100.");
      return;
    }
    if (isMinor(nomineeForm.dob) && (!nomineeForm.guardianName?.trim() || !nomineeForm.guardianRelation?.trim() || !nomineeForm.guardianAddress?.trim())) {
      setFormError("Enter the minor nominee's guardian name, relationship and address.");
      return;
    }
    const nominees = draft.nominees.some((nominee) => nominee.id === nomineeForm.id)
      ? draft.nominees.map((nominee) => nominee.id === nomineeForm.id ? nomineeForm : nominee)
      : [...draft.nominees, nomineeForm];
    setDraft({ ...draft, nominees });
    setNomineeForm(null);
    setFormError("");
  };

  const removeNominee = (id: string) => {
    setDraft({
      ...draft,
      nominees: draft.nominees.filter((nominee) => nominee.id !== id),
      epsNomineeId: draft.epsNomineeId === id ? null : draft.epsNomineeId,
    });
  };

  const esign = () => {
    const nextErrors = nomineeErrors();
    if (!draft.declarationAccepted) nextErrors.push("Accept the declaration before verifying the OTP.");
    if (nextErrors.length) return showErrors(nextErrors);
    const stamp = Date.now();
    const date = displayDate();
    const acknowledgementNumber = `ACK-NOM-${String(stamp).slice(-10)}`;
    const signed: NominationRecord = {
      ...draft,
      status: "e-signed",
      declarationAccepted: true,
      esignedOn: date,
      acknowledgementNumber,
      draftStep: 4,
    };
    persist(signed, 4, "Aadhaar e-sign completed", `${acknowledgementNumber} was registered successfully.`);
    setStep(4);
  };

  const startUpdate = () => {
    const next: NominationRecord = {
      ...draft,
      status: "draft",
      acknowledgementNumber: undefined,
      esignedOn: undefined,
      declarationAccepted: false,
      draftStep: 0,
    };
    setProfileAccepted(false);
    persist(next, 0, "Nomination update started", "A new editable draft was created from the last e-signed nomination.");
    setStep(0);
  };

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/online-services", label: "Online Services" }, { label: "e-Nomination" }]} />
      <PageHeader
        title={t("member.pages.nominationTitle")}
        description="Declare family details, allocate EPF benefits and complete Aadhaar e-sign in a guided mock flow."
      />
      <AlertBanner tone="info" title="Who can be nominated?" className="mb-6">
        If you have a family under the EPF Scheme, EPF nominees must be chosen from that family. EPS family means an eligible spouse and children; an EPS nominee is recorded only when no such EPS family is listed. A fresh nomination is required when a member who declared no family later acquires one.
      </AlertBanner>
      <StepIndicator steps={steps} current={step} />

      {errors.length ? (
        <div ref={errorRef} tabIndex={-1} role="alert" aria-labelledby="nomination-errors" className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 outline-none focus:ring-2 focus:ring-rose-500">
          <h2 id="nomination-errors" className="font-semibold">Please fix the following</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">{errors.map((error) => <li key={error}>{error}</li>)}</ul>
        </div>
      ) : null}

      {step < 4 ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-100 bg-white px-4 py-3 text-sm">
          <p className="text-navy-700">Status: <StatusBadge status={draft.status} /> {draft.lastUpdated ? ` · Last saved ${draft.lastUpdated}` : ""}</p>
          <button type="button" className="btn-ghost" onClick={saveDraft}>Save draft</button>
        </div>
      ) : null}

      {step === 0 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Check your profile</h2>
          <p className="mt-2 text-sm text-navy-700">Your profile must have a verified Aadhaar before an e-Nomination can be signed.</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs text-navy-600">Name</dt><dd className="mt-1 font-semibold">{session.profile.name}</dd></div>
            <div className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs text-navy-600">Date of birth</dt><dd className="mt-1 font-semibold">{session.profile.dateOfBirth}</dd></div>
            <div className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs text-navy-600">Mobile</dt><dd className="mt-1 font-semibold">{session.profile.mobile}</dd></div>
            <div className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs text-navy-600">Aadhaar</dt><dd className="mt-1 font-semibold">{session.profile.aadhaar} · {session.kyc.aadhaar}</dd></div>
          </dl>
          <AlertBanner tone={profileComplete ? "success" : "warning"} title={profileComplete ? "Profile is eligible" : "Profile action required"} className="mt-5">
            {profileComplete ? "Required profile details and Aadhaar verification are available." : "Update your profile and Aadhaar KYC before continuing."}
          </AlertBanner>
          <label className="mt-5 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm">
            <input type="checkbox" className="mt-1" checked={profileAccepted} onChange={(event) => setProfileAccepted(event.target.checked)} />
            <span>I confirm that my name, date of birth, mobile number and Aadhaar details shown above are correct.</span>
          </label>
          <button type="button" className="btn-primary mt-6" onClick={validateProfile}>Continue to family details</button>
        </Surface>
      ) : null}

      {step === 1 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Family declaration</h2>
          <fieldset className="mt-5">
            <legend className="label">Do you currently have a family?</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {[true, false].map((value) => (
                <label key={String(value)} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-navy-100 p-4">
                  <input type="radio" name="has-family" className="mt-1" checked={draft.hasFamily === value} onChange={() => setDraft({ ...draft, hasFamily: value })} />
                  <span><strong>{value ? "Yes, I have a family" : "No, I do not have a family"}</strong><span className="mt-1 block text-sm text-navy-600">{value ? "EPF nominees must be selected from the family members added below." : "You may nominate another person, but must file a fresh nomination if you later acquire a family."}</span></span>
                </label>
              ))}
            </div>
          </fieldset>

          {draft.hasFamily ? (
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-semibold text-navy-950">Family members</h3><button type="button" className="btn-ghost" onClick={() => { setFamilyForm(blankFamily()); setFormError(""); }}>Add family member</button></div>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {draft.family.map((member) => (
                  <article key={member.id} className="rounded-2xl border border-navy-100 p-4">
                    <h4 className="font-semibold">{member.name}</h4><p className="mt-1 text-sm text-navy-700">{member.relation} · DOB {member.dob} · {member.dependent ? "Dependent" : "Not dependent"}</p>
                    <div className="mt-3 flex gap-2"><button type="button" className="btn-ghost" onClick={() => { setFamilyForm({ ...member }); setFormError(""); }}>Edit</button><button type="button" className="text-sm font-semibold text-rose-700" onClick={() => removeFamilyMember(member.id)}>Remove</button></div>
                  </article>
                ))}
              </div>
              {familyForm ? (
                <div className="mt-4 rounded-2xl border border-navy-200 bg-navy-50 p-4">
                  <h3 className="font-semibold">{draft.family.some((member) => member.id === familyForm.id) ? "Edit" : "Add"} family member</h3>
                  <div className="mt-4 grid gap-4 md:grid-cols-3">
                    <label><span className="label">Full name</span><input className="input" value={familyForm.name} onChange={(event) => setFamilyForm({ ...familyForm, name: event.target.value })} /></label>
                    <label><span className="label">Relationship</span><input className="input" value={familyForm.relation} onChange={(event) => setFamilyForm({ ...familyForm, relation: event.target.value })} placeholder="e.g. Spouse, Daughter" /></label>
                    <label><span className="label">Date of birth</span><input type="date" className="input" value={familyForm.dob} onChange={(event) => setFamilyForm({ ...familyForm, dob: event.target.value })} /></label>
                  </div>
                  <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={familyForm.dependent} onChange={(event) => setFamilyForm({ ...familyForm, dependent: event.target.checked })} />Financially dependent on me</label>
                  {formError ? <p role="alert" className="mt-3 text-sm text-rose-700">{formError}</p> : null}
                  <div className="mt-4 flex gap-2"><button type="button" className="btn-primary" onClick={saveFamilyMember}>Save member</button><button type="button" className="btn-ghost" onClick={() => { setFamilyForm(null); setFormError(""); }}>Cancel</button></div>
                </div>
              ) : null}
            </div>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(0)}>Back</button><button type="button" className="btn-primary" onClick={validateFamily}>Continue to nominees</button></div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <div className="space-y-6">
          <Surface>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h2 className="font-display text-xl font-semibold text-navy-950">EPF nominees and allocation</h2><p className="mt-1 text-sm text-navy-700">Allocate the full EPF benefit. Aadhaar is collected as last four digits only in this mock.</p></div>
              <div className={`rounded-2xl px-4 py-2 text-center ${total === 100 ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"}`}><span className="block text-xs font-semibold">Allocated</span><strong className="text-2xl">{total}%</strong></div>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {draft.nominees.map((nominee) => (
                <article key={nominee.id} className="rounded-2xl border border-navy-100 p-4">
                  <div className="flex justify-between gap-3"><div><h3 className="font-semibold">{nominee.name}</h3><p className="mt-1 text-sm text-navy-700">{nominee.relation} · DOB {nominee.dob} · Aadhaar ending {nominee.aadhaarLastFour || "—"}</p></div><strong className="font-display text-2xl">{nominee.share}%</strong></div>
                  {isMinor(nominee.dob) ? <p className="mt-2 text-xs text-navy-600">Minor · Guardian: {nominee.guardianName || "Required"}</p> : null}
                  <div className="mt-3 flex gap-2"><button type="button" className="btn-ghost" onClick={() => { setNomineeForm({ ...nominee }); setFormError(""); }}>Edit</button><button type="button" className="text-sm font-semibold text-rose-700" onClick={() => removeNominee(nominee.id)}>Remove</button></div>
                </article>
              ))}
            </div>
            <button type="button" className="btn-ghost mt-4" onClick={() => { const nominee = blankNominee(); if (draft.hasFamily && draft.family[0]) { const member = draft.family[0]; Object.assign(nominee, { familyMemberId: member.id, name: member.name, relation: member.relation, dob: member.dob }); } setNomineeForm(nominee); setFormError(""); }}>Add EPF nominee</button>

            {nomineeForm ? (
              <div className="mt-4 rounded-2xl border border-navy-200 bg-navy-50 p-4">
                <h3 className="font-semibold">{draft.nominees.some((nominee) => nominee.id === nomineeForm.id) ? "Edit" : "Add"} EPF nominee</h3>
                {draft.hasFamily ? (
                  <label className="mt-4 block"><span className="label">Select declared family member</span><select className="input max-w-lg" value={nomineeForm.familyMemberId ?? ""} onChange={(event) => selectFamilyNominee(event.target.value)}><option value="">Select family member</option>{draft.family.map((member) => <option key={member.id} value={member.id}>{member.name} — {member.relation}</option>)}</select></label>
                ) : null}
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <label><span className="label">Nominee full name</span><input className="input" disabled={Boolean(draft.hasFamily)} value={nomineeForm.name} onChange={(event) => setNomineeForm({ ...nomineeForm, name: event.target.value })} /></label>
                  <label><span className="label">Relationship</span><input className="input" disabled={Boolean(draft.hasFamily)} value={nomineeForm.relation} onChange={(event) => setNomineeForm({ ...nomineeForm, relation: event.target.value })} /></label>
                  <label><span className="label">Date of birth</span><input type="date" className="input" disabled={Boolean(draft.hasFamily)} value={nomineeForm.dob} onChange={(event) => setNomineeForm({ ...nomineeForm, dob: event.target.value })} /></label>
                  <label><span className="label">EPF share (%)</span><input type="number" min={1} max={100} className="input" value={nomineeForm.share || ""} onChange={(event) => setNomineeForm({ ...nomineeForm, share: Number(event.target.value) })} /></label>
                  <label><span className="label">Aadhaar last four digits</span><input inputMode="numeric" maxLength={4} className="input" value={nomineeForm.aadhaarLastFour ?? ""} onChange={(event) => setNomineeForm({ ...nomineeForm, aadhaarLastFour: event.target.value.replace(/\D/g, "").slice(0, 4) })} /></label>
                </div>
                {isMinor(nomineeForm.dob) ? (
                  <fieldset className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                    <legend className="px-1 font-semibold text-amber-950">Guardian details required for a minor</legend>
                    <div className="mt-2 grid gap-4 md:grid-cols-3">
                      <label><span className="label">Guardian full name</span><input className="input" value={nomineeForm.guardianName ?? ""} onChange={(event) => setNomineeForm({ ...nomineeForm, guardianName: event.target.value })} /></label>
                      <label><span className="label">Guardian relationship</span><input className="input" value={nomineeForm.guardianRelation ?? ""} onChange={(event) => setNomineeForm({ ...nomineeForm, guardianRelation: event.target.value })} /></label>
                      <label><span className="label">Guardian address</span><textarea className="input min-h-20" value={nomineeForm.guardianAddress ?? ""} onChange={(event) => setNomineeForm({ ...nomineeForm, guardianAddress: event.target.value })} /></label>
                    </div>
                  </fieldset>
                ) : null}
                {formError ? <p role="alert" className="mt-3 text-sm text-rose-700">{formError}</p> : null}
                <div className="mt-4 flex gap-2"><button type="button" className="btn-primary" onClick={saveNomineeMember}>Save nominee</button><button type="button" className="btn-ghost" onClick={() => { setNomineeForm(null); setFormError(""); }}>Cancel</button></div>
              </div>
            ) : null}
          </Surface>

          <Surface>
            <h2 className="font-display text-xl font-semibold text-navy-950">EPS family / nominee information</h2>
            {epsFamily.length ? (
              <AlertBanner tone="success" title="Eligible EPS family is available" className="mt-4">
                Pension benefits are payable under scheme rules to the eligible EPS family listed here: {epsFamily.map((member) => `${member.name} (${member.relation})`).join(", ")}. A separate EPS nominee is not recorded.
              </AlertBanner>
            ) : (
              <div className="mt-4">
                <AlertBanner tone="warning" title="No eligible EPS spouse or child is listed">
                  Select one person from your EPF nominees for EPS nomination. This does not change the EPF percentage allocation.
                </AlertBanner>
                <label className="mt-4 block max-w-lg"><span className="label">EPS nominee</span><select className="input" value={draft.epsNomineeId ?? ""} onChange={(event) => setDraft({ ...draft, epsNomineeId: event.target.value || null })}><option value="">Select EPS nominee</option>{draft.nominees.map((nominee) => <option key={nominee.id} value={nominee.id}>{nominee.name} — {nominee.relation}</option>)}</select></label>
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(1)}>Back</button><button type="button" className="btn-primary" onClick={validateNominees}>Review nomination</button></div>
          </Surface>
        </div>
      ) : null}

      {step === 3 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">Review and Aadhaar e-sign</h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <section className="rounded-2xl bg-navy-50 p-4"><h3 className="font-semibold">Member</h3><p className="mt-2 text-sm">{session.profile.name} · UAN {session.uan}</p><p className="text-sm text-navy-700">{session.profile.aadhaar} · Aadhaar {session.kyc.aadhaar}</p></section>
            <section className="rounded-2xl bg-navy-50 p-4"><h3 className="font-semibold">Family declaration</h3><p className="mt-2 text-sm">{draft.hasFamily ? `Yes · ${draft.family.length} member${draft.family.length === 1 ? "" : "s"} listed` : "No family declared"}</p><p className="text-sm text-navy-700">{epsFamily.length ? `${epsFamily.length} eligible EPS family member(s)` : `EPS nominee: ${draft.nominees.find((nominee) => nominee.id === draft.epsNomineeId)?.name}`}</p></section>
          </div>
          <section className="mt-4 rounded-2xl border border-navy-100 p-4">
            <div className="flex items-center justify-between"><h3 className="font-semibold">EPF allocation</h3><strong className="text-emerald-700">{total}%</strong></div>
            <ul className="mt-3 divide-y divide-navy-100">{draft.nominees.map((nominee) => <li key={nominee.id} className="flex justify-between gap-3 py-3 text-sm"><span><strong>{nominee.name}</strong><span className="block text-navy-600">{nominee.relation} · Aadhaar ending {nominee.aadhaarLastFour}{isMinor(nominee.dob) ? ` · Guardian ${nominee.guardianName}` : ""}</span></span><strong>{nominee.share}%</strong></li>)}</ul>
          </section>
          <label className="mt-5 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input type="checkbox" className="mt-1" checked={Boolean(draft.declarationAccepted)} onChange={(event) => setDraft({ ...draft, declarationAccepted: event.target.checked })} /><span>I declare that the family and nominee details are true, the EPF shares reflect my wishes, and I authorize Aadhaar OTP e-sign for this nomination.</span></label>
          <div className="my-5"><MockOtp onVerified={esign} /></div>
          <button type="button" className="btn-ghost" onClick={() => setStep(2)}>Back and edit</button>
        </Surface>
      ) : null}

      {step === 4 && draft.status === "e-signed" ? (
        <Surface>
          <StatusBadge status={draft.status} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy-950">e-Nomination registered</h2>
          <p className="mt-2 text-navy-700">Acknowledgement: <strong>{draft.acknowledgementNumber}</strong></p>
          <p className="mt-1 text-sm text-navy-600">Aadhaar e-signed on {draft.esignedOn}. The latest signed nomination is now the source of truth for this member session.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-navy-50 p-4"><p className="text-xs text-navy-600">Family declaration</p><p className="mt-1 font-semibold">{draft.hasFamily ? `Yes · ${draft.family.length} listed` : "No family"}</p></div>
            <div className="rounded-2xl bg-navy-50 p-4"><p className="text-xs text-navy-600">EPF nominees</p><p className="mt-1 font-semibold">{draft.nominees.length} · {total}% allocated</p></div>
            <div className="rounded-2xl bg-navy-50 p-4"><p className="text-xs text-navy-600">EPS</p><p className="mt-1 font-semibold">{epsFamily.length ? `${epsFamily.length} family member(s)` : draft.nominees.find((nominee) => nominee.id === draft.epsNomineeId)?.name}</p></div>
          </div>
          <details className="mt-5 rounded-2xl border border-navy-100 p-4"><summary className="cursor-pointer font-semibold">View nomination history</summary><ol className="mt-4 space-y-3">{(draft.events ?? []).map((event) => <li key={event.id} className="border-l-2 border-navy-200 pl-3 text-sm"><strong>{event.title}</strong><span className="block text-navy-600">{event.date} · {event.description}</span></li>)}</ol></details>
          <button type="button" className="btn-primary mt-6" onClick={startUpdate}>Start an update</button>
        </Surface>
      ) : null}

      {step === 4 && draft.status !== "e-signed" ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold">Acknowledgement is not available yet</h2>
          <p className="mt-2 text-sm text-navy-700">Return to review and complete Aadhaar e-sign.</p>
          <button type="button" className="btn-primary mt-5" onClick={() => setStep(3)}>Return to e-sign</button>
        </Surface>
      ) : null}
    </div>
  );
}
