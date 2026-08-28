"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEMO_PASSWORD, DEMO_UAN, demoSession } from "@/lib/data/mock-member";
import type { ClaimRecord, MemberSession, ProfileDetails } from "@/types";

const STORAGE_KEY = "epfo.session";

type AuthContextValue = {
  session: MemberSession | null;
  ready: boolean;
  login: (uan: string, password: string) => { ok: true } | { ok: false; code: "uan" | "password" };
  logout: () => void;
  selectMemberId: (memberId: string) => void;
  updateProfile: (patch: Partial<ProfileDetails>) => void;
  addClaim: (claim: ClaimRecord) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<MemberSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setSession(JSON.parse(raw) as MemberSession);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setReady(true);
    }
  }, []);

  const persist = (next: MemberSession | null) => {
    setSession(next);
    if (next) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    else window.localStorage.removeItem(STORAGE_KEY);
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
        persist({
          ...demoSession,
          uan: trimmed,
          lastLogin: new Date().toLocaleString("en-IN", { hour12: true }),
        });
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
      addClaim: (claim) => {
        if (!session) return;
        persist({ ...session, claims: [claim, ...session.claims] });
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
