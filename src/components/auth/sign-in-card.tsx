"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { SessionHub } from "@/components/auth/session-hub";
import { AccessibleCaptcha } from "@/components/ui/captcha";
import { AlertBanner } from "@/components/ui/alert";
import { useAuth } from "@/lib/auth/auth-context";
import { useT } from "@/lib/i18n/locale-context";

export function SignInCard({
  title,
  defaultNext,
}: {
  title: string;
  defaultNext: string;
}) {
  const t = useT();
  const { login, session } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || defaultNext;
  const [uan, setUan] = useState("");
  const [password, setPassword] = useState("");
  const [captchaOk, setCaptchaOk] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <form
      className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setError(null);
        if (!captchaOk) {
          setError(t("login.captchaRequired"));
          return;
        }
        const result = login(uan, password);
        if (!result.ok) {
          setError(result.code === "uan" ? t("login.invalidUan") : t("login.wrongPassword"));
          return;
        }
        router.push(next.startsWith("/") ? next : defaultNext);
      }}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-600">Universal Account Number (UAN)</p>
      <h2 className="mt-1 font-display text-2xl font-semibold text-navy-950">{title}</h2>
      <p className="mt-2 text-sm text-navy-700">
        One-time login. After this you get Member e-Sewa, Passbook and EPFiGMS grievances in the same session.
      </p>

      {session ? <div className="mt-4"><SessionHub compact /></div> : null}
      {error ? (
        <AlertBanner tone="danger" title="Could not sign in" className="mt-4">
          {error}
        </AlertBanner>
      ) : null}

      <label className="label mt-5" htmlFor="uan">
        UAN Number *
      </label>
      <input
        id="uan"
        name="uan"
        inputMode="numeric"
        autoComplete="username"
        placeholder="Paste or type 12-digit UAN"
        className="input"
        value={uan}
        onChange={(e) => setUan(e.target.value.replace(/[^\d]/g, "").slice(0, 12))}
        onPaste={(e) => {
          e.preventDefault();
          setUan(e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 12));
        }}
      />
      <p className="mt-1.5 text-xs text-navy-700">Pasting is allowed. Official portal blocked paste — this redesign does not.</p>

      <label className="label mt-5" htmlFor="password">
        Password *
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        className="input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="mt-5">
        <AccessibleCaptcha onValidChange={setCaptchaOk} />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="btn-primary">
          Sign in
        </button>
        <button
          type="button"
          className="btn-ghost"
          onClick={() => {
            setUan("");
            setPassword("");
            setError(null);
          }}
        >
          Reset
        </button>
      </div>

      <p className="mt-5 text-xs text-navy-600">{t("login.demo")}</p>
      <Link href="/forgot-password" className="mt-3 inline-block text-sm font-semibold text-navy-800 hover:underline">
        Forgot Password?
      </Link>
    </form>
  );
}
