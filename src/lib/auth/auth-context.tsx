"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEMO_PASSWORD, DEMO_UAN, demoSession, publicAlerts } from "@/lib/data/mock-member";
import type {
  CertificateSurrenderRecord,
  ClaimRecord,
  DocumentMetadata,
  GrievanceRecord,
  MemberSession,
  NominationRecord,
  PersonalizedAlert,
  ProfileDetails,
  TransferRecord,
} from "@/types";

const STORAGE_KEY = "epfo.session";

type AuthContextValue = {
  session: MemberSession | null;
  ready: boolean;
  login: (uan: string, password: string) => { ok: true } | { ok: false; code: "uan" | "password" };
  logout: () => void;
  selectMemberId: (memberId: string) => void;
  updateProfile: (patch: Partial<ProfileDetails>) => void;
  saveNomination: (nomination: NominationRecord) => void;
  addClaim: (claim: ClaimRecord) => void;
  saveClaim: (claim: ClaimRecord) => void;
  submitTransfer: (transfer: TransferRecord) => void;
  submitCertificateSurrender: (surrender: CertificateSurrenderRecord) => void;
  submitGrievance: (grievance: GrievanceRecord) => void;
  sendGrievanceReminder: (grievanceId: string, remarks: string) => void;
  addGrievanceDocuments: (grievanceId: string, documents: DocumentMetadata[]) => void;
  submitGrievanceFeedback: (grievanceId: string, rating: number, comments: string) => void;
  markAlertRead: (alertId: string) => void;
  setAlertRead: (alertId: string, read: boolean) => void;
  markAllAlertsRead: () => void;
  toggleAlertPinned: (alertId: string) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function cloneDemoSession(): MemberSession {
  return JSON.parse(JSON.stringify(demoSession)) as MemberSession;
}

function storeSession(session: MemberSession | null) {
  try {
    if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Keep the active in-memory session when browser storage is unavailable.
  }
}

function publicNoticeAlerts(): PersonalizedAlert[] {
  const links: Record<string, string> = {
    a1: "/member/passbook",
    a2: "/member/nomination",
    a3: "/pensioners",
    a4: "/faq",
  };
  const priorities: Record<string, PersonalizedAlert["priority"]> = {
    danger: "high",
    warning: "high",
    info: "normal",
    success: "low",
  };
  return publicAlerts.map((notice) => ({
    id: `notice-${notice.id}`,
    category: "notice",
    priority: priorities[notice.tone],
    title: notice.title,
    body: notice.body,
    date: notice.date,
    href: links[notice.id] ?? "/news",
    read: false,
    pinned: notice.pinned,
  }));
}

/** Merge old saved sessions with new mock-domain defaults without losing user changes. */
export function migrateMemberSession(saved: Partial<MemberSession>): MemberSession {
  const defaults = cloneDemoSession();
  const accounts = Array.isArray(saved.accounts) && saved.accounts.length ? saved.accounts : defaults.accounts;
  const selectedMemberId = accounts.some((account) => account.memberId === saved.selectedMemberId)
    ? saved.selectedMemberId!
    : accounts[0].memberId;
  const savedAlerts = Array.isArray(saved.alerts) ? saved.alerts : defaults.alerts ?? [];
  const noticeAlerts = publicNoticeAlerts();
  const claims = (Array.isArray(saved.claims) ? saved.claims : defaults.claims).map((claim) => ({
    ...claim,
    details: claim.details && typeof claim.details === "object" ? claim.details : {},
    documents: Array.isArray(claim.documents) ? claim.documents : [],
    events: Array.isArray(claim.events) ? claim.events : [],
  }));
  const grievances = (Array.isArray(saved.grievances) ? saved.grievances : defaults.grievances ?? []).map(
    (grievance) => ({
      ...grievance,
      documents: Array.isArray(grievance.documents) ? grievance.documents : [],
      events: Array.isArray(grievance.events) ? grievance.events : [],
    }),
  );
  return {
    ...defaults,
    ...saved,
    schemaVersion: 3,
    accounts,
    selectedMemberId,
    profile: { ...defaults.profile, ...(saved.profile ?? {}) },
    nominees: Array.isArray(saved.nominees) ? saved.nominees : defaults.nominees,
    claims,
    serviceHistory: Array.isArray(saved.serviceHistory) ? saved.serviceHistory : defaults.serviceHistory,
    grievances,
    nomination: saved.nomination
      ? {
          ...defaults.nomination!,
          ...saved.nomination,
          family: Array.isArray(saved.nomination.family) ? saved.nomination.family : defaults.nomination!.family,
          nominees: Array.isArray(saved.nomination.nominees)
            ? saved.nomination.nominees
            : (Array.isArray(saved.nominees) ? saved.nominees : defaults.nomination!.nominees),
          events: Array.isArray(saved.nomination.events) ? saved.nomination.events : defaults.nomination!.events,
        }
      : { ...defaults.nomination!, nominees: Array.isArray(saved.nominees) ? saved.nominees : defaults.nominees },
    transfers: Array.isArray(saved.transfers) ? saved.transfers : defaults.transfers,
    schemeCertificates: Array.isArray(saved.schemeCertificates)
      ? saved.schemeCertificates
      : defaults.schemeCertificates,
    certificateSurrenders: Array.isArray(saved.certificateSurrenders)
      ? saved.certificateSurrenders
      : defaults.certificateSurrenders,
    alerts: [
      ...savedAlerts,
      ...noticeAlerts.filter((notice) => !savedAlerts.some((alert) => alert.id === notice.id)),
    ],
    kyc: { ...defaults.kyc, ...(saved.kyc ?? {}) },
  };
}

function workflowAlert(
  category: PersonalizedAlert["category"],
  title: string,
  body: string,
  href: string,
): PersonalizedAlert {
  return {
    id: `alert-${Date.now()}`,
    category,
    priority: "normal",
    title,
    body,
    href,
    date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    read: false,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<MemberSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const migrated = migrateMemberSession(JSON.parse(raw) as Partial<MemberSession>);
        setSession(migrated);
        storeSession(migrated);
      }
    } catch {
      storeSession(null);
    } finally {
      setReady(true);
    }
  }, []);

  const persist = (next: MemberSession | null) => {
    setSession(next);
    storeSession(next);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      ready,
      login: (uan, password) => {
        const trimmed = uan.replace(/\s/g, "");
        if (!/^\d{12}$/.test(trimmed)) return { ok: false, code: "uan" };
        if (trimmed !== DEMO_UAN || password !== DEMO_PASSWORD) {
          return { ok: false, code: "password" };
        }
        persist(migrateMemberSession({
          ...cloneDemoSession(),
          uan: trimmed,
          lastLogin: new Date().toLocaleString("en-IN", { hour12: true }),
        }));
        return { ok: true };
      },
      logout: () => persist(null),
      selectMemberId: (memberId) => {
        if (!session) return;
        persist({ ...session, selectedMemberId: memberId });
      },
      updateProfile: (patch) => {
        if (!session) return;
        persist({ ...session, profile: { ...session.profile, ...patch } });
      },
      saveNomination: (nomination) => {
        if (!session) return;
        const signed = nomination.status === "e-signed";
        const alert = workflowAlert(
          "nomination",
          signed ? "e-Nomination registered" : "e-Nomination draft saved",
          signed
            ? `${session.profile.name}, your nomination ${nomination.acknowledgementNumber ?? ""} was Aadhaar e-signed successfully.`
            : `${session.profile.name}, your nomination changes are saved. Complete Aadhaar e-sign when ready.`,
          "/member/nomination",
        );
        persist({
          ...session,
          nomination,
          nominees: nomination.nominees,
          alerts: [
            alert,
            ...(session.alerts ?? []).filter(
              (item) => !(item.category === "nomination" && !item.read && item.title === "e-Nomination draft saved"),
            ),
          ],
        });
      },
      addClaim: (claim) => {
        if (!session) return;
        persist({
          ...session,
          claims: [
            claim,
            ...session.claims.filter(
              (item) =>
                item.id !== claim.id &&
                !(item.status === "draft" && item.type === claim.type && item.memberId === claim.memberId),
            ),
          ],
          alerts: claim.status === "draft"
            ? session.alerts
            : [
                workflowAlert("claim", "Claim submitted", `${claim.acknowledgementNumber ?? claim.id} has been received.`, `/member/claims/track?claim=${claim.id}`),
                ...(session.alerts ?? []),
              ],
        });
      },
      saveClaim: (claim) => {
        if (!session) return;
        persist({
          ...session,
          claims: [claim, ...session.claims.filter((item) => item.id !== claim.id)],
        });
      },
      submitTransfer: (transfer) => {
        if (!session) return;
        persist({
          ...session,
          transfers: [transfer, ...(session.transfers ?? [])],
          alerts: [
            workflowAlert("transfer", "Transfer request submitted", `${transfer.acknowledgementNumber} is now under review.`, "/member/transfer"),
            ...(session.alerts ?? []),
          ],
          serviceHistory: (session.serviceHistory ?? []).map((record) =>
            record.memberId === transfer.sourceMemberId ? { ...record, transferStatus: "in-progress" } : record,
          ),
        });
      },
      submitCertificateSurrender: (surrender) => {
        if (!session) return;
        persist({
          ...session,
          certificateSurrenders: [surrender, ...(session.certificateSurrenders ?? [])],
          schemeCertificates: (session.schemeCertificates ?? []).map((certificate) =>
            certificate.id === surrender.certificateId
              ? { ...certificate, status: "surrender-in-progress" }
              : certificate,
          ),
          alerts: [
            workflowAlert("certificate", "Certificate surrender submitted", `${surrender.acknowledgementNumber} is now under review.`, "/member/scheme-certificate"),
            ...(session.alerts ?? []),
          ],
        });
      },
      submitGrievance: (grievance) => {
        if (!session) return;
        persist({
          ...session,
          grievances: [grievance, ...(session.grievances ?? []).filter((item) => item.id !== grievance.id)],
          alerts: [
            workflowAlert(
              "grievance",
              "Grievance registered",
              `${grievance.registrationNumber} has been routed to ${grievance.office}.`,
              `/member/grievance?case=${encodeURIComponent(grievance.id)}`,
            ),
            ...(session.alerts ?? []),
          ],
        });
      },
      sendGrievanceReminder: (grievanceId, remarks) => {
        if (!session) return;
        const now = new Date();
        const displayDate = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
        const grievance = (session.grievances ?? []).find((item) => item.id === grievanceId);
        if (!grievance) return;
        persist({
          ...session,
          grievances: (session.grievances ?? []).map((item) =>
            item.id === grievanceId
              ? {
                  ...item,
                  reminderCount: (item.reminderCount ?? 0) + 1,
                  lastReminderOn: now.toISOString(),
                  updatedOn: displayDate,
                  events: [
                    ...item.events,
                    {
                      id: `event-${Date.now()}`,
                      date: displayDate,
                      title: "Reminder sent",
                      description: remarks || "Member requested an update on the pending grievance.",
                      status: "under-review" as const,
                    },
                  ],
                }
              : item,
          ),
          alerts: [
            workflowAlert("grievance", "Reminder sent", `A reminder was sent for ${grievance.registrationNumber}.`, `/member/grievance?case=${encodeURIComponent(grievanceId)}`),
            ...(session.alerts ?? []),
          ],
        });
      },
      addGrievanceDocuments: (grievanceId, documents) => {
        if (!session || documents.length === 0) return;
        const now = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
        const grievance = (session.grievances ?? []).find((item) => item.id === grievanceId);
        if (!grievance) return;
        persist({
          ...session,
          grievances: (session.grievances ?? []).map((item) =>
            item.id === grievanceId
              ? {
                  ...item,
                  documents: [...item.documents, ...documents],
                  updatedOn: now,
                  events: [
                    ...item.events,
                    {
                      id: `event-${Date.now()}`,
                      date: now,
                      title: "Additional documents uploaded",
                      description: `${documents.length} document metadata record${documents.length === 1 ? "" : "s"} added by the member.`,
                      status: "under-review" as const,
                    },
                  ],
                }
              : item,
          ),
          alerts: [
            workflowAlert("grievance", "Documents added", `Supporting documents were added to ${grievance.registrationNumber}.`, `/member/grievance?case=${encodeURIComponent(grievanceId)}`),
            ...(session.alerts ?? []),
          ],
        });
      },
      submitGrievanceFeedback: (grievanceId, rating, comments) => {
        if (!session) return;
        const now = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
        const grievance = (session.grievances ?? []).find((item) => item.id === grievanceId);
        if (!grievance) return;
        persist({
          ...session,
          grievances: (session.grievances ?? []).map((item) =>
            item.id === grievanceId
              ? {
                  ...item,
                  feedback: { rating, comments, submittedOn: now },
                  status: "closed" as const,
                  updatedOn: now,
                  events: [
                    ...item.events,
                    {
                      id: `event-${Date.now()}`,
                      date: now,
                      title: "Feedback submitted",
                      description: `${rating}/5 rating received. The grievance is now closed.`,
                      status: "completed" as const,
                    },
                  ],
                }
              : item,
          ),
          alerts: [
            workflowAlert("grievance", "Thank you for your feedback", `Your feedback for ${grievance.registrationNumber} was saved.`, `/member/grievance?case=${encodeURIComponent(grievanceId)}`),
            ...(session.alerts ?? []),
          ],
        });
      },
      markAlertRead: (alertId) => {
        if (!session) return;
        persist({
          ...session,
          alerts: (session.alerts ?? []).map((alert) => (alert.id === alertId ? { ...alert, read: true } : alert)),
        });
      },
      setAlertRead: (alertId, read) => {
        if (!session) return;
        persist({
          ...session,
          alerts: (session.alerts ?? []).map((alert) => (alert.id === alertId ? { ...alert, read } : alert)),
        });
      },
      markAllAlertsRead: () => {
        if (!session) return;
        persist({
          ...session,
          alerts: (session.alerts ?? []).map((alert) => ({ ...alert, read: true })),
        });
      },
      toggleAlertPinned: (alertId) => {
        if (!session) return;
        persist({
          ...session,
          alerts: (session.alerts ?? []).map((alert) =>
            alert.id === alertId ? { ...alert, pinned: !alert.pinned } : alert,
          ),
        });
      },
    }),
    [session, ready],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
