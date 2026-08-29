"use client";

import { AuthProvider } from "@/lib/auth/auth-context";
import { FontScaleProvider } from "@/lib/a11y/font-scale";
import { LocaleProvider } from "@/lib/i18n/locale-context";
import type { Locale } from "@/types";

export function Providers({
  children,
  initialLocale = "en",
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  return (
    <LocaleProvider initialLocale={initialLocale}>
      <FontScaleProvider>
        <AuthProvider>{children}</AuthProvider>
      </FontScaleProvider>
    </LocaleProvider>
  );
}
