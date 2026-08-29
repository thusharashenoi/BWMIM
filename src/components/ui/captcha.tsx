"use client";

import { useEffect, useRef } from "react";
import { useT } from "@/lib/i18n/locale-context";

const SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

type Grecaptcha = {
  ready: (cb: () => void) => void;
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      callback: () => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => number;
  reset: (id?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

let scriptPromise: Promise<void> | null = null;

function loadRecaptcha() {
  if (window.grecaptcha) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("recaptcha"));
    document.head.appendChild(script);
  });
  return scriptPromise;
}

export function AccessibleCaptcha({
  onValidChange,
  variant = "default",
}: {
  onValidChange: (valid: boolean) => void;
  variant?: "default" | "outline" | "compact";
}) {
  const t = useT();
  const hostRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<number | null>(null);
  const onValidChangeRef = useRef(onValidChange);
  onValidChangeRef.current = onValidChange;

  useEffect(() => {
    let cancelled = false;
    onValidChangeRef.current(false);

    loadRecaptcha()
      .then(() => {
        if (cancelled || !hostRef.current || !window.grecaptcha) return;
        window.grecaptcha.ready(() => {
          if (cancelled || !hostRef.current || widgetRef.current !== null) return;
          hostRef.current.innerHTML = "";
          widgetRef.current = window.grecaptcha!.render(hostRef.current, {
            sitekey: SITE_KEY,
            callback: () => onValidChangeRef.current(true),
            "expired-callback": () => onValidChangeRef.current(false),
            "error-callback": () => onValidChangeRef.current(false),
          });
        });
      })
      .catch(() => {
        onValidChangeRef.current(false);
      });

    return () => {
      cancelled = true;
      if (widgetRef.current !== null && window.grecaptcha) {
        try {
          window.grecaptcha.reset(widgetRef.current);
        } catch {
          /* already gone */
        }
        widgetRef.current = null;
      }
    };
  }, []);

  const boxed = variant === "outline" || variant === "compact";

  return (
    <div
      className={
        variant === "compact"
          ? "relative rounded-xl border border-navy-300 px-3 pb-2.5 pt-3"
          : variant === "outline"
            ? "relative rounded-xl border border-navy-300 px-4 pb-3 pt-4"
            : "rounded-2xl border border-navy-100 bg-navy-50/70 p-4"
      }
    >
      <p
        className={
          boxed
            ? "absolute -top-2 left-3 bg-white px-1 text-xs font-semibold text-navy-700"
            : "mb-2 text-sm font-semibold text-navy-900"
        }
      >
        {t("login.captcha")}
      </p>
      <div className="overflow-hidden">
        <div ref={hostRef} className="g-recaptcha" />
      </div>
    </div>
  );
}
