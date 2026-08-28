"use client";

const TICKER = [
  "Passbook updates for wage months Sept–Oct 2025 are under process due to revamped ECR ledger posting. Temporary non-visibility of contributions is expected. Inconvenience is regretted.",
  "EPFO has been improving and enhancing its services through various technical upgrades. The inconvenience caused to Members due to intermittent disruption in claim filing services is deeply regretted.",
  "Dear Pensioner, now submit Digital Life Certificate (Jeevan Pramaan Patra) from home using Facial Authentication Technology (FAT).",
  "A new functionality on Unified Portal has been launched to facilitate members and Employers to submit Member profile updation requests online.",
  "PREVENT FRAUD!! Never share your UAN / Password / PAN / Aadhaar / Bank details / OTP with anyone. EPFO never asks for these over call, WhatsApp or social media.",
  "https://www.epfindia.gov.in IS THE ONLY OFFICIAL WEBSITE OF EPFO. There is no official app other than UMANG.",
];

export function NoticeTicker() {
  const text = TICKER.join("   •   ");

  return (
    <div className="border-b border-amber-200 bg-amber-50">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
        <span className="shrink-0 rounded-full bg-rose-700 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
          Notice
        </span>
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <p className="animate-ticker whitespace-nowrap text-sm text-navy-900">{text}</p>
        </div>
      </div>
    </div>
  );
}
