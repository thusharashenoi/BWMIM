"use client";

import { publicAlerts } from "@/lib/data/mock-member";

export function NoticeTicker() {
  const text = publicAlerts.map((notice) => `${notice.title}: ${notice.body}`).join("   •   ");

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
