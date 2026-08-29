"use client";

import { useEffect } from "react";
import { IconClose } from "@/components/ui/icons";

export function ImportantUpdateBody() {
  return (
    <div className="text-[15px] leading-relaxed text-navy-950">
      <div className="flex items-center gap-2">
        <Megaphone />
        <h2 className="font-display text-xl font-semibold text-amber-800">Important Update</h2>
      </div>
      <div className="mt-2 h-px bg-amber-700/70" />
      <p className="mt-5">
        The facility for Direct UAN Allotment and UAN Activation through this portal has been discontinued.
      </p>
      <p className="mt-3">
        You can now generate or activate your UAN through Aadhaar-based Face Authentication (FAT) on the{" "}
        <strong>UMANG App</strong>.
      </p>
      <p className="mt-5 font-semibold">To proceed:</p>
      <ul className="mt-2 list-disc space-y-1.5 pl-5">
        <li>Download the UMANG App from the Google Play Store or Apple App Store.</li>
        <li>Select EPFO Services.</li>
        <li>
          Choose &quot;UAN Allotment and Activation&quot; or &quot;UAN Activation&quot; under &quot;UAN Services
          Through Face Auth&quot; and follow the instructions.
        </li>
      </ul>
      <p className="mt-5">For assistance, contact:</p>
      <p className="mt-1 flex items-center gap-2 font-semibold">
        <PhoneIcon />
        14470 (EPFO Helpdesk)
      </p>

      <div className="my-8 h-px bg-amber-700/50" />

      <div className="flex items-center gap-2">
        <Megaphone />
        <h2 className="font-display text-xl font-semibold text-amber-800">महत्वपूर्ण सूचना</h2>
      </div>
      <div className="mt-2 h-px bg-amber-700/70" />
      <p className="mt-5">
        इस पोर्टल के माध्यम से प्रत्यक्ष यूएएन आवंटन और यूएएन सक्रियण की सुविधा बंद कर दी गई है।
      </p>
      <p className="mt-3">
        अब आप आधार आधारित फेस ऑथेंटिकेशन के माध्यम से यूएएन <strong>UMANG ऐप</strong> पर जनरेट / सक्रिय कर सकते हैं।
      </p>
      <p className="mt-5 font-semibold">आगे बढ़ने के लिए:</p>
      <ul className="mt-2 list-disc space-y-1.5 pl-5">
        <li>Google Play Store या Apple App Store से UMANG ऐप डाउनलोड करें।</li>
        <li>EPFO सेवाएँ चुनें।</li>
        <li>फेस ऑथ के अंतर्गत “UAN Allotment and Activation” या “UAN Activation” चुनें और निर्देशों का पालन करें।</li>
      </ul>
      <p className="mt-5">सहायता के लिए संपर्क करें:</p>
      <p className="mt-1 flex items-center gap-2 font-semibold">
        <PhoneIcon />
        14470 (EPFO हेल्पडेस्क)
      </p>
    </div>
  );
}

export function ImportantUpdateModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button type="button" className="absolute inset-0 bg-navy-950/45" aria-label="Close" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="important-update-title"
        className="relative z-10 max-h-[min(88vh,44rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-navy-100 bg-white px-8 py-7 shadow-lift"
      >
        <button
          type="button"
          className="absolute right-4 top-4 rounded-full p-1.5 text-navy-500 hover:bg-navy-50 hover:text-navy-900"
          onClick={onClose}
          aria-label="Close"
        >
          <IconClose />
        </button>
        <span id="important-update-title" className="sr-only">
          Important Update
        </span>
        <ImportantUpdateBody />
      </div>
    </div>
  );
}

function Megaphone() {
  return (
    <svg className="h-5 w-5 text-amber-800" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 10v4c0 .6.4 1 1 1h2l5 3V6L7 9H5c-.6 0-1 .4-1 1z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16.5 8.5a4.5 4.5 0 010 7M18.7 6.5a7.5 7.5 0 010 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 3.8h2.2l1.2 3-1.6 1.2a12 12 0 006.7 6.7l1.2-1.6 3 1.2v2.2c0 .7-.5 1.3-1.2 1.4C10.8 18.7 5.3 13.2 4.1 5c-.1-.7.5-1.2 1.4-1.2z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
