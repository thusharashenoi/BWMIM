"use client";

import { useState } from "react";
import type { DocumentMetadata, WorkflowStatus } from "@/types";
import { useT } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  draft: "bg-navy-50 text-navy-800",
  submitted: "bg-sky-50 text-sky-800",
  "under-review": "bg-amber-50 text-amber-900",
  "action-required": "bg-rose-50 text-rose-800",
  approved: "bg-emerald-50 text-emerald-800",
  settled: "bg-emerald-50 text-emerald-800",
  completed: "bg-emerald-50 text-emerald-800",
  rejected: "bg-rose-50 text-rose-800",
  cancelled: "bg-slate-100 text-slate-700",
};

const documentCategoryKeys: Record<string, string> = {
  "death-certificate": "deathCertificate",
  "composite-claim": "compositeClaim",
  "supporting-optional": "supportingOptional",
  "supporting-employment-optional": "supportingEmploymentOptional",
  "Death certificate / claimant proof": "deathCertificate",
  "Composite claim supporting document": "compositeClaim",
  "Supporting document (optional)": "supportingOptional",
  "Supporting employment document (optional)": "supportingEmploymentOptional",
};

export function StatusBadge({ status }: { status: WorkflowStatus | string }) {
  const t = useT();
  const key = `screens.status.${status}`;
  const translated = t(key);
  const label = translated === key ? status.replaceAll("-", " ") : translated;
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", translated === key && "capitalize", statusStyles[status] ?? statusStyles.draft)}>
      {label}
    </span>
  );
}

export function StepIndicator({ steps, current }: { steps: string[]; current: number }) {
  const t = useT();
  return (
    <ol className="mb-8 grid gap-2 sm:grid-flow-col sm:auto-cols-fr" aria-label={t("screens.widgets.progress")}>
      {steps.map((step, index) => (
        <li
          key={step}
          aria-current={index === current ? "step" : undefined}
          className={cn(
            "rounded-xl border px-3 py-2 text-xs font-semibold",
            index < current && "border-emerald-200 bg-emerald-50 text-emerald-800",
            index === current && "border-navy-700 bg-navy-50 text-navy-950",
            index > current && "border-navy-100 bg-white text-navy-500",
          )}
        >
          {index + 1}. {step}
        </li>
      ))}
    </ol>
  );
}

export function MockOtp({ onVerified }: { onVerified: () => void }) {
  const t = useT();
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const verify = () => {
    if (otp !== "123456") {
      setError(t("screens.widgets.otpError"));
      return;
    }
    setError("");
    onVerified();
  };
  return (
    <div className="rounded-2xl border border-navy-100 bg-navy-50 p-4">
      <label htmlFor="mock-otp" className="label">{t("screens.common.otpLabel")}</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="mock-otp"
          className="input max-w-xs"
          inputMode="numeric"
          maxLength={6}
          value={otp}
          onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))}
          placeholder={t("screens.common.otpDemo")}
          aria-describedby={error ? "otp-error" : undefined}
        />
        <button type="button" className="btn-primary" onClick={verify}>{t("screens.common.otpVerify")}</button>
      </div>
      {error ? <p id="otp-error" role="alert" className="mt-2 text-sm text-rose-700">{error}</p> : null}
      <p className="mt-2 text-xs text-navy-600">{t("screens.widgets.otpNoSms")}</p>
    </div>
  );
}

export function DocumentMetadataSelector({
  category,
  onAdd,
}: {
  category: string;
  onAdd: (document: DocumentMetadata) => void;
}) {
  const t = useT();
  const categoryKey = documentCategoryKeys[category];
  const translatedCategory = categoryKey ? t(`screens.widgets.documentCategories.${categoryKey}`) : category;
  return (
    <label className="block rounded-2xl border border-dashed border-navy-300 bg-navy-50 p-4">
      <span className="label">{t("screens.widgets.addDocumentCategory", { category: translatedCategory })}</span>
      <input
        type="file"
        className="block w-full text-sm text-navy-700 file:mr-3 file:rounded-full file:border-0 file:bg-white file:px-4 file:py-2 file:font-semibold"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          onAdd({
            id: `doc-${Date.now()}`,
            name: file.name,
            category,
            size: file.size,
            mimeType: file.type || "application/octet-stream",
            addedOn: new Date().toISOString(),
          });
          event.target.value = "";
        }}
      />
      <span className="mt-2 block text-xs text-navy-600">{t("screens.widgets.documentMetadataNote")}</span>
    </label>
  );
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-navy-200 bg-navy-50 p-6 text-center">
      <h3 className="font-semibold text-navy-950">{title}</h3>
      <p className="mt-1 text-sm text-navy-700">{body}</p>
    </div>
  );
}
