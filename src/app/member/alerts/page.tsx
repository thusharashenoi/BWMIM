"use client";

import { NoticeCard } from "@/components/ui/alert";
import { PageHeader } from "@/components/ui/page-header";
import { publicAlerts } from "@/lib/data/mock-member";

export default function AlertsPage() {
  return (
    <div>
      <PageHeader
        title="Alerts desk"
        description="Notices use tone, date and pinning instead of a raw scrolling ticker."
      />
      <div className="grid gap-4">
        {publicAlerts.map((item) => (
          <NoticeCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
