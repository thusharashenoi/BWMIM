"use client";

import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export function MemberIdSelect() {
  const { session, selectMemberId } = useAuth();
  const t = useT();
  if (!session) return null;

  return (
    <label className="block">
      <span className="label">{t("member.selectMember")}</span>
      <select
        className="input"
        value={session.selectedMemberId}
        onChange={(e) => selectMemberId(e.target.value)}
      >
        {session.accounts.map((account) => (
          <option key={account.memberId} value={account.memberId}>
            {account.memberId} — {account.establishmentName}
            {account.isCurrent ? ` (${t("member.currentAccount")})` : ""}
          </option>
        ))}
      </select>
    </label>
  );
}

export function useSelectedAccount() {
  const { session } = useAuth();
  return session?.accounts.find((a) => a.memberId === session.selectedMemberId) ?? session?.accounts[0];
}
