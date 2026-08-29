"use client";

import { useEffect } from "react";
import { IconClose } from "@/components/ui/icons";
import { useT } from "@/lib/i18n/locale-context";

export function ImportantUpdateBody() {
  const t = useT();
  return (
    <div className="text-[15px] leading-relaxed text-navy-950">
      <div className="flex items-center gap-2">
        <Megaphone />
        <h2 className="font-display text-xl font-semibold text-amber-800">{t("umang.title")}</h2>
      </div>
      <div className="mt-2 h-px bg-amber-700/70" />
      <p className="mt-5">{t("umang.p1")}</p>
      <p className="mt-3">{t("umang.p2")}</p>
      <p className="mt-5 font-semibold">{t("umang.proceed")}</p>
      <ul className="mt-2 list-disc space-y-1.5 pl-5">
        <li>{t("umang.step1")}</li>
        <li>{t("umang.step2")}</li>
        <li>{t("umang.step3")}</li>
      </ul>
      <p className="mt-5">{t("umang.assist")}</p>
      <p className="mt-1 flex items-center gap-2 font-semibold">
        <PhoneIcon />
        {t("umang.helpdesk")}
      </p>
    </div>
  );
}

export function ImportantUpdateModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button type="button" className="absolute inset-0 bg-navy-950/45" aria-label={t("umang.close")} onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="important-update-title"
        className="relative z-10 max-h-[min(88vh,44rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-navy-100 bg-white px-8 py-7 shadow-lift"
      >
        <button
          type="button"
          className="absolute right-4 top-4 rounded-full p-1.5 text-navy-500 hover:bg-navy-50 hover:text-navy-900"
          onClick={onClose}
          aria-label={t("umang.close")}
        >
          <IconClose />
        </button>
        <span id="important-update-title" className="sr-only">
          {t("umang.title")}
        </span>
        <ImportantUpdateBody />
      </div>
    </div>
  );
}

function Megaphone() {
  return (
    <svg className="h-5 w-5 text-amber-800" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 10v4c0 .6.4 1 1 1h2l5 3V6L7 9H5c-.6 0-1 .4-1 1z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.5 8.5a4.5 4.5 0 010 7M18.7 6.5a7.5 7.5 0 010 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 3.8h2.2l1.2 3-1.6 1.2a12 12 0 006.7 6.7l1.2-1.6 3 1.2v2.2c0 .7-.5 1.3-1.2 1.4C10.8 18.7 5.3 13.2 4.1 5c-.1-.7.5-1.2 1.4-1.2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
