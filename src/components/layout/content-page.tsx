"use client";

import { PublicShell } from "@/components/layout/public-shell";
import { Breadcrumbs, PageHeader, Surface } from "@/components/ui/page-header";
import { useT } from "@/lib/i18n/locale-context";

export function ContentPage({
  crumbs,
  title,
  description,
  eyebrow,
  children,
}: {
  crumbs: { href?: string; label: string }[];
  title: string;
  description?: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  const t = useT();
  return (
    <PublicShell>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Breadcrumbs items={[{ href: "/", label: t("nav.home") }, ...crumbs]} />
        <PageHeader eyebrow={eyebrow} title={title} description={description} />
        <Surface className="prose-epfo">{children}</Surface>
      </div>
    </PublicShell>
  );
}
