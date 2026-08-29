"use client";

import { useState } from "react";
import { useT } from "@/lib/i18n/locale-context";

export function AccessibleCaptcha({
  onValidChange,
  variant = "default",
}: {
  onValidChange: (valid: boolean) => void;
  variant?: "default" | "outline" | "compact";
}) {
  const t = useT();
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const boxed = variant === "outline" || variant === "compact";

  function toggle() {
    if (busy) return;
    if (checked) {
      setChecked(false);
      onValidChange(false);
      return;
    }
    setBusy(true);
    window.setTimeout(() => {
      setChecked(true);
      setBusy(false);
      onValidChange(true);
    }, 450);
  }

  return (
    <div
      className={
        variant === "compact"
          ? "relative rounded-xl border border-navy-300 px-3 pb-2.5 pt-3"
          : variant === "outline"
            ? "relative rounded-xl border border-navy-300 px-4 pb-3 pt-4"
            : "rounded-2xl border border-navy-100 bg-navy-50/70 p-4"
      }
    >
      <p
        className={
          boxed
            ? "absolute -top-2 left-3 bg-white px-1 text-xs font-semibold text-navy-700"
            : "mb-2 text-sm font-semibold text-navy-900"
        }
      >
        {t("login.captcha")}
      </p>
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        aria-label={t("login.captcha")}
        onClick={toggle}
        className="flex h-[74px] w-[304px] max-w-full items-center gap-3 rounded-[2px] border border-[#d3d3d3] bg-[#f9f9f9] px-3 text-left shadow-[0_0_2px_rgba(0,0,0,0.08)]"
      >
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[2px] border-2 border-[#c1c1c1] bg-white">
          {busy ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#1a73e8] border-t-transparent" />
          ) : checked ? (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M5 12.5l5 5 9-11"
                stroke="#1e8e3e"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
        </span>
        <span className="flex-1 text-[14px] leading-5 text-[#1f1f1f]">{t("login.notRobot")}</span>
        <span className="flex w-14 shrink-0 flex-col items-center text-center">
          <svg className="h-8 w-8" viewBox="0 0 32 32" aria-hidden>
            <circle cx="16" cy="16" r="14" fill="#1a73e8" />
            <circle cx="16" cy="16" r="7" fill="#fff" />
            <path
              d="M16 5v4M16 23v4M5 16h4M23 16h4"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="16" cy="16" r="2.2" fill="#1a73e8" />
          </svg>
          <span className="mt-0.5 text-[9px] font-medium tracking-wide text-[#555]">{t("login.captchaBadge")}</span>
        </span>
      </button>
    </div>
  );
}
