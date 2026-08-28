import { cn } from "@/lib/utils";
import type { AlertItem } from "@/types";

const tones = {
  info: "border-sky-200 bg-sky-50 text-sky-950",
  success: "border-emerald-200 bg-emerald-50 text-emerald-950",
  warning: "border-amber-200 bg-amber-50 text-amber-950",
  danger: "border-rose-200 bg-rose-50 text-rose-950",
};

const pills = {
  info: "bg-sky-600",
  success: "bg-emerald-600",
  warning: "bg-amber-600",
  danger: "bg-rose-600",
};

export function AlertBanner({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: AlertItem["tone"];
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div role="status" className={cn("rounded-2xl border px-4 py-3.5 shadow-sm", tones[tone], className)}>
      <div className="flex items-start gap-3">
        <span className={cn("mt-1 inline-block h-2.5 w-2.5 shrink-0 rounded-full", pills[tone])} />
        <div>
          <p className="font-semibold leading-snug">{title}</p>
          {children ? <div className="mt-1 text-sm leading-relaxed opacity-90">{children}</div> : null}
        </div>
      </div>
    </div>
  );
}

export function NoticeCard({ item }: { item: AlertItem }) {
  return (
    <article className={cn("rounded-2xl border p-4 shadow-sm", tones[item.tone])}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] opacity-70">
          {item.pinned ? "Pinned notice" : item.tone}
        </span>
        <time className="text-xs opacity-70">{item.date}</time>
      </div>
      <h3 className="font-semibold leading-snug">{item.title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed opacity-90">{item.body}</p>
    </article>
  );
}
