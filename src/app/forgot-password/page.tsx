"use client";

import { ContentPage } from "@/components/layout/content-page";

export default function ForgotPasswordPage() {
  return (
    <ContentPage
      crumbs={[{ href: "/login", label: "Sign in" }, { label: "Forgot password" }]}
      title="Reset password"
      description="Password is shared across Member e-Sewa and Passbook. A reset here updates both."
    >
      <form className="grid max-w-lg gap-4">
        <label>
          <span className="label">UAN</span>
          <input className="input" inputMode="numeric" />
        </label>
        <button type="button" className="btn-primary w-fit">
          Send reset OTP
        </button>
      </form>
    </ContentPage>
  );
}
