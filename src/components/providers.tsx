"use client";

import { AuthProvider } from "@/lib/auth/auth-context";
import { FontScaleProvider } from "@/lib/a11y/font-scale";
import { LocaleProvider } from "@/lib/i18n/locale-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <FontScaleProvider>
        <AuthProvider>{children}</AuthProvider>
      </FontScaleProvider>
    </LocaleProvider>
  );
}
