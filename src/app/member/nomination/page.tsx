"use client";

import { useEffect, useRef, useState } from "react";
import { MockOtp, StatusBadge, StepIndicator } from "@/components/member/workflow-primitives";
import { AlertBanner } from "@/components/ui/alert";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";
import { localizeSeed } from "@/lib/i18n/seed-text";
import type { FamilyMember, NominationRecord, Nominee, WorkflowEvent } from "@/types";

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
  const steps = [
    t("screens.nomination.steps.profile"),
    t("screens.nomination.steps.family"),
    t("screens.nomination.steps.nominees"),
    t("screens.nomination.steps.review"),
    t("screens.nomination.steps.acknowledgement"),
  ];
  const eventCode = (title: string, description: string) => {
    if (title === "Family declaration saved") {
      return description === "Member declared that they have no family." ? "noFamilySaved" : "familySaved";
    }
    return ({
      "Draft saved": "draftSaved",
      "Profile confirmed": "profileConfirmed",
      "Nomination ready for e-sign": "readyForEsign",
      "Aadhaar e-sign completed": "esignCompleted",
      "Nomination update started": "updateStarted",
    }[title] ?? title);
  };
  const eventCopy = (title: string, description: string) => {
    const code = eventCode(title, description);
    const titleKey = `screens.nomination.events.${code}.title`;
    const descriptionKey = `screens.nomination.events.${code}.description`;
    const translatedTitle = t(titleKey);
    const acknowledgementNumber = description.match(/ACK-[A-Z0-9-]+/)?.[0] ?? description;
    const translatedDescription = t(descriptionKey, { number: code === "esignCompleted" ? acknowledgementNumber : "" });
    return {
      title: translatedTitle === titleKey ? title : translatedTitle,
      description: translatedDescription === descriptionKey ? description : translatedDescription,
    };
  };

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
    eventTitle = "draftSaved",
    eventDescription = "draftSaved",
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
    if (!profileComplete) nextErrors.push(t("screens.nomination.errors.completeProfile"));
    if (!profileAccepted) nextErrors.push(t("screens.nomination.errors.confirmProfile"));
    if (nextErrors.length) return showErrors(nextErrors);
    setErrors([]);
    persist(draft, 1, "profileConfirmed", "profileConfirmed");
    setStep(1);
  };

  const validateFamily = () => {
    const nextErrors: string[] = [];
    if (draft.hasFamily === null) nextErrors.push(t("screens.nomination.errors.declareFamily"));
    if (draft.hasFamily && draft.family.length === 0) nextErrors.push(t("screens.nomination.errors.addFamilyMember"));
    if (nextErrors.length) return showErrors(nextErrors);
    setErrors([]);
    persist(draft, 2, draft.hasFamily ? "familySaved" : "noFamilySaved", draft.hasFamily ? "familySaved" : "noFamilySaved");
    setStep(2);
  };

  const nomineeErrors = () => {
    const nextErrors: string[] = [];
    if (!draft.nominees.length) nextErrors.push(t("screens.nomination.errors.addNominee"));
    if (total !== 100) nextErrors.push(t("screens.nomination.errors.shareTotal", { total }));
    draft.nominees.forEach((nominee) => {
      if (!nominee.name || !nominee.relation || !nominee.dob) nextErrors.push(t("screens.nomination.errors.completeNominee", { name: nominee.name || t("screens.nomination.anEpfNominee") }));
      if (!/^\d{4}$/.test(nominee.aadhaarLastFour ?? "")) nextErrors.push(t("screens.nomination.errors.aadhaarFourFor", { name: nominee.name || t("screens.nomination.eachNominee") }));
      if (draft.hasFamily && (!nominee.familyMemberId || !draft.family.some((member) => member.id === nominee.familyMemberId))) {
        nextErrors.push(t("screens.nomination.errors.mustBeFamily", { name: nominee.name || t("screens.nomination.eachNominee") }));
      }
      if (isMinor(nominee.dob) && (!nominee.guardianName || !nominee.guardianRelation || !nominee.guardianAddress)) {
        nextErrors.push(t("screens.nomination.errors.guardianForMinor", { name: nominee.name }));
      }
    });
    if (epsFamily.length === 0 && !draft.epsNomineeId) nextErrors.push(t("screens.nomination.errors.selectEpsNominee"));
    if (draft.epsNomineeId && !draft.nominees.some((nominee) => nominee.id === draft.epsNomineeId)) nextErrors.push(t("screens.nomination.errors.validEpsNominee"));
    return [...new Set(nextErrors)];
  };

  const validateNominees = () => {
    const nextErrors = nomineeErrors();
    if (nextErrors.length) return showErrors(nextErrors);
    setErrors([]);
    persist({ ...draft, status: "pending-esign" }, 3, "readyForEsign", "readyForEsign");
    setStep(3);
  };

  const saveFamilyMember = () => {
    if (!familyForm) return;
    if (!familyForm.name.trim() || !familyForm.relation.trim() || !familyForm.dob) {
      setFormError(t("screens.nomination.errors.familyFields"));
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
      setFormError(t("screens.nomination.errors.nomineeFields"));
      return;
    }
    if (!/^\d{4}$/.test(nomineeForm.aadhaarLastFour ?? "")) {
      setFormError(t("screens.nomination.errors.aadhaarFour"));
      return;
    }
    if (nomineeForm.share <= 0 || nomineeForm.share > 100) {
      setFormError(t("screens.nomination.errors.shareRange"));
      return;
    }
    if (isMinor(nomineeForm.dob) && (!nomineeForm.guardianName?.trim() || !nomineeForm.guardianRelation?.trim() || !nomineeForm.guardianAddress?.trim())) {
      setFormError(t("screens.nomination.errors.guardianFields"));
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
    if (!draft.declarationAccepted) nextErrors.push(t("screens.nomination.errors.acceptDeclaration"));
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
    persist(signed, 4, "esignCompleted", acknowledgementNumber);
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
    persist(next, 0, "updateStarted", "updateStarted");
    setStep(0);
  };

  return (
    <div>
      <Breadcrumbs items={[{ href: "/member/online-services", label: t("member.onlineServices") }, { label: t("member.pages.nominationTitle") }]} />
      <PageHeader
        title={t("member.pages.nominationTitle")}
        description={t("screens.nomination.description")}
      />
      <AlertBanner tone="info" title={t("screens.nomination.whoCanBeNominated")} className="mb-6">
        {t("screens.nomination.whoCanBeNominatedBody")}
      </AlertBanner>
      <StepIndicator steps={steps} current={step} />

      {errors.length ? (
        <div ref={errorRef} tabIndex={-1} role="alert" aria-labelledby="nomination-errors" className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 outline-none focus:ring-2 focus:ring-rose-500">
          <h2 id="nomination-errors" className="font-semibold">{t("screens.nomination.fixFollowing")}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">{errors.map((error) => <li key={error}>{error}</li>)}</ul>
        </div>
      ) : null}

      {step < 4 ? (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-navy-100 bg-white px-4 py-3 text-sm">
          <p className="text-navy-700">{t("screens.nomination.status")} <StatusBadge status={draft.status} /> {draft.lastUpdated ? ` · ${t("screens.nomination.lastSaved", { date: draft.lastUpdated })}` : ""}</p>
          <button type="button" className="btn-ghost" onClick={saveDraft}>{t("screens.common.saveDraft")}</button>
        </div>
      ) : null}

      {step === 0 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.nomination.checkProfile")}</h2>
          <p className="mt-2 text-sm text-navy-700">{t("screens.nomination.checkProfileBody")}</p>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs text-navy-600">{t("screens.common.name")}</dt><dd className="mt-1 font-semibold">{session.profile.name}</dd></div>
            <div className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs text-navy-600">{t("screens.common.dob")}</dt><dd className="mt-1 font-semibold">{session.profile.dateOfBirth}</dd></div>
            <div className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs text-navy-600">{t("screens.nomination.mobile")}</dt><dd className="mt-1 font-semibold">{session.profile.mobile}</dd></div>
            <div className="rounded-2xl bg-navy-50 p-4"><dt className="text-xs text-navy-600">{t("screens.nomination.aadhaar")}</dt><dd className="mt-1 font-semibold">{session.profile.aadhaar} · {t(`screens.kyc.${session.kyc.aadhaar}`)}</dd></div>
          </dl>
          <AlertBanner tone={profileComplete ? "success" : "warning"} title={profileComplete ? t("screens.nomination.profileEligible") : t("screens.nomination.profileActionRequired")} className="mt-5">
            {profileComplete ? t("screens.nomination.profileEligibleBody") : t("screens.nomination.profileActionBody")}
          </AlertBanner>
          <label className="mt-5 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm">
            <input type="checkbox" className="mt-1" checked={profileAccepted} onChange={(event) => setProfileAccepted(event.target.checked)} />
            <span>{t("screens.nomination.profileDeclaration")}</span>
          </label>
          <button type="button" className="btn-primary mt-6" onClick={validateProfile}>{t("screens.nomination.continueFamily")}</button>
        </Surface>
      ) : null}

      {step === 1 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.nomination.familyDeclaration")}</h2>
          <fieldset className="mt-5">
            <legend className="label">{t("screens.nomination.haveFamily")}</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {[true, false].map((value) => (
                <label key={String(value)} className="flex cursor-pointer items-start gap-3 rounded-2xl border border-navy-100 p-4">
                  <input type="radio" name="has-family" className="mt-1" checked={draft.hasFamily === value} onChange={() => setDraft({ ...draft, hasFamily: value })} />
                  <span><strong>{value ? t("screens.nomination.yesFamily") : t("screens.nomination.noFamily")}</strong><span className="mt-1 block text-sm text-navy-600">{value ? t("screens.nomination.yesFamilyBody") : t("screens.nomination.noFamilyBody")}</span></span>
                </label>
              ))}
            </div>
          </fieldset>

          {draft.hasFamily ? (
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-semibold text-navy-950">{t("screens.nomination.familyMembers")}</h3><button type="button" className="btn-ghost" onClick={() => { setFamilyForm(blankFamily()); setFormError(""); }}>{t("screens.nomination.addFamilyMember")}</button></div>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {draft.family.map((member) => (
                  <article key={member.id} className="rounded-2xl border border-navy-100 p-4">
                    <h4 className="font-semibold">{member.name}</h4><p className="mt-1 text-sm text-navy-700">{t("screens.nomination.familyMemberSummary", { relation: localizeSeed(t, member.relation), dob: member.dob, dependency: member.dependent ? t("screens.nomination.dependent") : t("screens.nomination.notDependent") })}</p>
                    <div className="mt-3 flex gap-2"><button type="button" className="btn-ghost" onClick={() => { setFamilyForm({ ...member }); setFormError(""); }}>{t("screens.common.edit")}</button><button type="button" className="text-sm font-semibold text-rose-700" onClick={() => removeFamilyMember(member.id)}>{t("screens.common.remove")}</button></div>
                  </article>
                ))}
              </div>
              {familyForm ? (
                <div className="mt-4 rounded-2xl border border-navy-200 bg-navy-50 p-4">
                  <h3 className="font-semibold">{draft.family.some((member) => member.id === familyForm.id) ? t("screens.nomination.editFamilyMember") : t("screens.nomination.addFamilyMember")}</h3>
                  <div className="mt-4 grid gap-4 md:grid-cols-3">
                    <label><span className="label">{t("screens.nomination.fullName")}</span><input className="input" value={familyForm.name} onChange={(event) => setFamilyForm({ ...familyForm, name: event.target.value })} /></label>
                    <label><span className="label">{t("screens.common.relation")}</span><input className="input" value={familyForm.relation} onChange={(event) => setFamilyForm({ ...familyForm, relation: event.target.value })} placeholder={t("screens.nomination.relationPlaceholder")} /></label>
                    <label><span className="label">{t("screens.common.dob")}</span><input type="date" className="input" value={familyForm.dob} onChange={(event) => setFamilyForm({ ...familyForm, dob: event.target.value })} /></label>
                  </div>
                  <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={familyForm.dependent} onChange={(event) => setFamilyForm({ ...familyForm, dependent: event.target.checked })} />{t("screens.nomination.financiallyDependent")}</label>
                  {formError ? <p role="alert" className="mt-3 text-sm text-rose-700">{formError}</p> : null}
                  <div className="mt-4 flex gap-2"><button type="button" className="btn-primary" onClick={saveFamilyMember}>{t("screens.nomination.saveMember")}</button><button type="button" className="btn-ghost" onClick={() => { setFamilyForm(null); setFormError(""); }}>{t("common.cancel")}</button></div>
                </div>
              ) : null}
            </div>
          ) : null}
          <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(0)}>{t("screens.common.back")}</button><button type="button" className="btn-primary" onClick={validateFamily}>{t("screens.nomination.continueNominees")}</button></div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <div className="space-y-6">
          <Surface>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.nomination.epfNomineesTitle")}</h2><p className="mt-1 text-sm text-navy-700">{t("screens.nomination.epfNomineesBody")}</p></div>
              <div className={`rounded-2xl px-4 py-2 text-center ${total === 100 ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-900"}`}><span className="block text-xs font-semibold">{t("screens.nomination.allocated")}</span><strong className="text-2xl">{total}%</strong></div>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {draft.nominees.map((nominee) => (
                <article key={nominee.id} className="rounded-2xl border border-navy-100 p-4">
                  <div className="flex justify-between gap-3"><div><h3 className="font-semibold">{nominee.name}</h3><p className="mt-1 text-sm text-navy-700">{t("screens.nomination.nomineeSummary", { relation: localizeSeed(t, nominee.relation), dob: nominee.dob, aadhaar: nominee.aadhaarLastFour || "—" })}</p></div><strong className="font-display text-2xl">{nominee.share}%</strong></div>
                  {isMinor(nominee.dob) ? <p className="mt-2 text-xs text-navy-600">{t("screens.nomination.minorGuardian", { guardian: nominee.guardianName || t("screens.nomination.required") })}</p> : null}
                  <div className="mt-3 flex gap-2"><button type="button" className="btn-ghost" onClick={() => { setNomineeForm({ ...nominee }); setFormError(""); }}>{t("screens.common.edit")}</button><button type="button" className="text-sm font-semibold text-rose-700" onClick={() => removeNominee(nominee.id)}>{t("screens.common.remove")}</button></div>
                </article>
              ))}
            </div>
            <button type="button" className="btn-ghost mt-4" onClick={() => { const nominee = blankNominee(); if (draft.hasFamily && draft.family[0]) { const member = draft.family[0]; Object.assign(nominee, { familyMemberId: member.id, name: member.name, relation: member.relation, dob: member.dob }); } setNomineeForm(nominee); setFormError(""); }}>{t("screens.nomination.addEpfNominee")}</button>

            {nomineeForm ? (
              <div className="mt-4 rounded-2xl border border-navy-200 bg-navy-50 p-4">
                <h3 className="font-semibold">{draft.nominees.some((nominee) => nominee.id === nomineeForm.id) ? t("screens.nomination.editEpfNominee") : t("screens.nomination.addEpfNominee")}</h3>
                {draft.hasFamily ? (
                  <label className="mt-4 block"><span className="label">{t("screens.nomination.selectDeclaredFamily")}</span><select className="input max-w-lg" value={nomineeForm.familyMemberId ?? ""} onChange={(event) => selectFamilyNominee(event.target.value)}><option value="">{t("screens.nomination.selectFamilyMember")}</option>{draft.family.map((member) => <option key={member.id} value={member.id}>{member.name} — {localizeSeed(t, member.relation)}</option>)}</select></label>
                ) : null}
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  <label><span className="label">{t("screens.nomination.nomineeFullName")}</span><input className="input" disabled={Boolean(draft.hasFamily)} value={nomineeForm.name} onChange={(event) => setNomineeForm({ ...nomineeForm, name: event.target.value })} /></label>
                  <label><span className="label">{t("screens.common.relation")}</span><input className="input" disabled={Boolean(draft.hasFamily)} value={nomineeForm.relation} onChange={(event) => setNomineeForm({ ...nomineeForm, relation: event.target.value })} /></label>
                  <label><span className="label">{t("screens.common.dob")}</span><input type="date" className="input" disabled={Boolean(draft.hasFamily)} value={nomineeForm.dob} onChange={(event) => setNomineeForm({ ...nomineeForm, dob: event.target.value })} /></label>
                  <label><span className="label">{t("screens.nomination.epfShare")}</span><input type="number" min={1} max={100} className="input" value={nomineeForm.share || ""} onChange={(event) => setNomineeForm({ ...nomineeForm, share: Number(event.target.value) })} /></label>
                  <label><span className="label">{t("screens.nomination.aadhaarLastFour")}</span><input inputMode="numeric" maxLength={4} className="input" value={nomineeForm.aadhaarLastFour ?? ""} onChange={(event) => setNomineeForm({ ...nomineeForm, aadhaarLastFour: event.target.value.replace(/\D/g, "").slice(0, 4) })} /></label>
                </div>
                {isMinor(nomineeForm.dob) ? (
                  <fieldset className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                    <legend className="px-1 font-semibold text-amber-950">{t("screens.nomination.guardianRequired")}</legend>
                    <div className="mt-2 grid gap-4 md:grid-cols-3">
                      <label><span className="label">{t("screens.nomination.guardianFullName")}</span><input className="input" value={nomineeForm.guardianName ?? ""} onChange={(event) => setNomineeForm({ ...nomineeForm, guardianName: event.target.value })} /></label>
                      <label><span className="label">{t("screens.nomination.guardianRelationship")}</span><input className="input" value={nomineeForm.guardianRelation ?? ""} onChange={(event) => setNomineeForm({ ...nomineeForm, guardianRelation: event.target.value })} /></label>
                      <label><span className="label">{t("screens.nomination.guardianAddress")}</span><textarea className="input min-h-20" value={nomineeForm.guardianAddress ?? ""} onChange={(event) => setNomineeForm({ ...nomineeForm, guardianAddress: event.target.value })} /></label>
                    </div>
                  </fieldset>
                ) : null}
                {formError ? <p role="alert" className="mt-3 text-sm text-rose-700">{formError}</p> : null}
                <div className="mt-4 flex gap-2"><button type="button" className="btn-primary" onClick={saveNomineeMember}>{t("screens.nomination.saveNominee")}</button><button type="button" className="btn-ghost" onClick={() => { setNomineeForm(null); setFormError(""); }}>{t("common.cancel")}</button></div>
              </div>
            ) : null}
          </Surface>

          <Surface>
            <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.nomination.epsInformation")}</h2>
            {epsFamily.length ? (
              <AlertBanner tone="success" title={t("screens.nomination.eligibleEpsFamily")} className="mt-4">
                {t("screens.nomination.eligibleEpsFamilyBody", { members: epsFamily.map((member) => `${member.name} (${localizeSeed(t, member.relation)})`).join(", ") })}
              </AlertBanner>
            ) : (
              <div className="mt-4">
                <AlertBanner tone="warning" title={t("screens.nomination.noEligibleEpsFamily")}>
                  {t("screens.nomination.noEligibleEpsFamilyBody")}
                </AlertBanner>
                <label className="mt-4 block max-w-lg"><span className="label">{t("screens.nomination.epsNominee")}</span><select className="input" value={draft.epsNomineeId ?? ""} onChange={(event) => setDraft({ ...draft, epsNomineeId: event.target.value || null })}><option value="">{t("screens.nomination.selectEpsNominee")}</option>{draft.nominees.map((nominee) => <option key={nominee.id} value={nominee.id}>{nominee.name} — {localizeSeed(t, nominee.relation)}</option>)}</select></label>
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="btn-ghost" onClick={() => setStep(1)}>{t("screens.common.back")}</button><button type="button" className="btn-primary" onClick={validateNominees}>{t("screens.nomination.reviewNomination")}</button></div>
          </Surface>
        </div>
      ) : null}

      {step === 3 ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold text-navy-950">{t("screens.nomination.reviewEsign")}</h2>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <section className="rounded-2xl bg-navy-50 p-4"><h3 className="font-semibold">{t("screens.nomination.member")}</h3><p className="mt-2 text-sm">{t("screens.nomination.memberUan", { name: session.profile.name, uan: session.uan })}</p><p className="text-sm text-navy-700">{t("screens.nomination.aadhaarStatus", { aadhaar: session.profile.aadhaar, status: t(`screens.kyc.${session.kyc.aadhaar}`) })}</p></section>
            <section className="rounded-2xl bg-navy-50 p-4"><h3 className="font-semibold">{t("screens.nomination.familyDeclaration")}</h3><p className="mt-2 text-sm">{draft.hasFamily ? t("screens.nomination.familyListed", { count: draft.family.length }) : t("screens.nomination.noFamilyDeclared")}</p><p className="text-sm text-navy-700">{epsFamily.length ? t("screens.nomination.eligibleEpsCount", { count: epsFamily.length }) : t("screens.nomination.epsNomineeName", { name: draft.nominees.find((nominee) => nominee.id === draft.epsNomineeId)?.name ?? "" })}</p></section>
          </div>
          <section className="mt-4 rounded-2xl border border-navy-100 p-4">
            <div className="flex items-center justify-between"><h3 className="font-semibold">{t("screens.nomination.epfAllocation")}</h3><strong className="text-emerald-700">{total}%</strong></div>
            <ul className="mt-3 divide-y divide-navy-100">{draft.nominees.map((nominee) => <li key={nominee.id} className="flex justify-between gap-3 py-3 text-sm"><span><strong>{nominee.name}</strong><span className="block text-navy-600">{isMinor(nominee.dob) ? t("screens.nomination.allocationMinorSummary", { relation: localizeSeed(t, nominee.relation), aadhaar: nominee.aadhaarLastFour ?? "", guardian: nominee.guardianName ?? "" }) : t("screens.nomination.allocationSummary", { relation: localizeSeed(t, nominee.relation), aadhaar: nominee.aadhaarLastFour ?? "" })}</span></span><strong>{nominee.share}%</strong></li>)}</ul>
          </section>
          <label className="mt-5 flex items-start gap-3 rounded-2xl border border-navy-100 p-4 text-sm"><input type="checkbox" className="mt-1" checked={Boolean(draft.declarationAccepted)} onChange={(event) => setDraft({ ...draft, declarationAccepted: event.target.checked })} /><span>{t("screens.nomination.declaration")}</span></label>
          <div className="my-5"><MockOtp onVerified={esign} /></div>
          <button type="button" className="btn-ghost" onClick={() => setStep(2)}>{t("screens.nomination.backAndEdit")}</button>
        </Surface>
      ) : null}

      {step === 4 && draft.status === "e-signed" ? (
        <Surface>
          <StatusBadge status={draft.status} />
          <h2 className="mt-4 font-display text-2xl font-semibold text-navy-950">{t("screens.nomination.registered")}</h2>
          <p className="mt-2 text-navy-700">{t("screens.nomination.acknowledgement", { number: draft.acknowledgementNumber ?? "" })}</p>
          <p className="mt-1 text-sm text-navy-600">{t("screens.nomination.registeredBody", { date: draft.esignedOn ?? "" })}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-navy-50 p-4"><p className="text-xs text-navy-600">{t("screens.nomination.familyDeclaration")}</p><p className="mt-1 font-semibold">{draft.hasFamily ? t("screens.nomination.yesListed", { count: draft.family.length }) : t("screens.nomination.noFamily")}</p></div>
            <div className="rounded-2xl bg-navy-50 p-4"><p className="text-xs text-navy-600">{t("screens.nomination.epfNominees")}</p><p className="mt-1 font-semibold">{t("screens.nomination.nomineesAllocated", { count: draft.nominees.length, total })}</p></div>
            <div className="rounded-2xl bg-navy-50 p-4"><p className="text-xs text-navy-600">EPS</p><p className="mt-1 font-semibold">{epsFamily.length ? t("screens.nomination.familyMemberCount", { count: epsFamily.length }) : draft.nominees.find((nominee) => nominee.id === draft.epsNomineeId)?.name}</p></div>
          </div>
          <details className="mt-5 rounded-2xl border border-navy-100 p-4"><summary className="cursor-pointer font-semibold">{t("screens.nomination.viewHistory")}</summary><ol className="mt-4 space-y-3">{(draft.events ?? []).map((event) => <li key={event.id} className="border-l-2 border-navy-200 pl-3 text-sm"><strong>{eventCopy(event.title, event.description).title}</strong><span className="block text-navy-600">{event.date} · {eventCopy(event.title, event.description).description}</span></li>)}</ol></details>
          <button type="button" className="btn-primary mt-6" onClick={startUpdate}>{t("screens.nomination.startUpdate")}</button>
        </Surface>
      ) : null}

      {step === 4 && draft.status !== "e-signed" ? (
        <Surface>
          <h2 className="font-display text-xl font-semibold">{t("screens.nomination.noAcknowledgement")}</h2>
          <p className="mt-2 text-sm text-navy-700">{t("screens.nomination.noAcknowledgementBody")}</p>
          <button type="button" className="btn-primary mt-5" onClick={() => setStep(3)}>{t("screens.nomination.returnToEsign")}</button>
        </Surface>
      ) : null}
    </div>
  );
}
