"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export function SessionHub({ compact = false }: { compact?: boolean }) {
  const { session } = useAuth();
  const t = useT();
  if (!session) return null;

  const hubs = [
    { href: "/member", title: t("hub.memberTitle"), body: t("hub.memberBody") },
    { href: "/member/passbook", title: t("hub.passTitle"), body: t("hub.passBody") },
    { href: "/member/grievance", title: t("hub.grvTitle"), body: t("hub.grvBody") },
  ];

  return (
    <div className="rounded-3xl border border-india-green/30 bg-emerald-50 p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-800">{t("hub.already")}</p>
      <h2 className="mt-1 font-display text-xl font-semibold text-navy-950">
        {session.name} · UAN {session.uan}
      </h2>
      <p className="mt-1 text-sm text-navy-800">{t("hub.hint")}</p>
      <div className={`mt-4 grid gap-3 ${compact ? "" : "sm:grid-cols-3"}`}>
        {hubs.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-2xl bg-white px-4 py-3 shadow-sm hover:shadow-card">
            <p className="font-semibold text-navy-950">{item.title}</p>
            <p className="mt-1 text-sm text-navy-700">{item.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
