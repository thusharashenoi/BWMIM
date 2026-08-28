"use client";

import { useState } from "react";
import { AlertBanner } from "@/components/ui/alert";
import { Surface } from "@/components/ui/page-header";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "home", label: "Home" },
  { id: "register", label: "Register Grievance" },
  { id: "reminder", label: "Send Reminder" },
  { id: "status", label: "View Status" },
  { id: "upload", label: "Upload Document" },
] as const;

const features = [
  "Grievance can be lodged by PF member, EPS Pensioner, Employer and Others",
  "OTP verification",
  "Online lodging of grievance / complaint based on UAN",
  "UAN integrated with master database of EPFO resulting in identification of EPF office for redress",
  "Grievance can be lodged for multiple PF numbers available in UAN",
  "PPO number validation / integration (for EPS pensioners) with centralised database of EPFO",
  "Facility to send reminder for pending grievance",
  "View current status of grievance",
  "Facility to provide feedback on redress of grievance",
  "Facility to upload more than one grievance document",
  "EPFiGMS is available in UMANG",
];

export function EpfigmsDesk({ uan }: { uan?: string }) {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>(uan ? "register" : "home");
  const [refNo, setRefNo] = useState<string | null>(null);

  return (
    <div>
      <nav className="mb-6 flex flex-wrap gap-1 border-b border-navy-100">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cn(
              "px-3 py-2.5 text-sm font-semibold",
              tab === item.id ? "border-b-2 border-saffron text-navy-950" : "text-navy-700 hover:text-navy-950",
            )}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {tab === "home" ? (
        <div className="space-y-4">
          <AlertBanner tone="danger" title="PREVENT FRAUD!!">
            Never share UAN, password, Aadhaar, PAN, bank details or OTP. EPFO never asks for these on call, WhatsApp
            or social media.
          </AlertBanner>
          <Surface>
            <h2 className="font-display text-2xl font-semibold text-navy-950">About EPFiGMS</h2>
            <p className="mt-3 leading-relaxed text-navy-800/85">
              EPFiGMS is a customised portal of EPFO to redress grievances. A complaint lodged here is routed to the
              concerned office among 135 field offices, or to Head Office, New Delhi. In this redesign it sits inside
              the same UAN session as Member e-Sewa and Passbook.
            </p>
            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-navy-800/85">
              {features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Surface>
        </div>
      ) : null}

      {tab === "register" ? (
        <Surface>
          <h2 className="font-semibold text-navy-950">Register Grievance</h2>
          {uan ? (
            <p className="mt-2 text-sm text-india-green">UAN {uan} is already filled from your single login.</p>
          ) : null}
          <form
            className="mt-5 grid gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setRefNo(`EPFGMS/${new Date().getFullYear()}/${Math.floor(100000 + Math.random() * 900000)}`);
              setTab("status");
            }}
          >
            <label>
              <span className="label">I am a</span>
              <select className="input" defaultValue="PF member">
                <option>PF member</option>
                <option>EPS Pensioner</option>
                <option>Employer</option>
                <option>Others</option>
              </select>
            </label>
            <label>
              <span className="label">UAN / PPO / Establishment code</span>
              <input className="input" name="uan" defaultValue={uan} required />
            </label>
            <label>
              <span className="label">Category</span>
              <select className="input">
                <option>Passbook / contribution not reflecting</option>
                <option>Claim settlement delay</option>
                <option>KYC / profile updation</option>
                <option>Transfer (Form 13)</option>
                <option>Pension / Jeevan Pramaan</option>
                <option>Others</option>
              </select>
            </label>
            <label>
              <span className="label">Description of grievance</span>
              <textarea className="input min-h-32" required />
            </label>
            <button type="submit" className="btn-primary w-fit">
              Lodge grievance
            </button>
          </form>
        </Surface>
      ) : null}

      {tab === "reminder" ? (
        <Surface>
          <h2 className="font-semibold text-navy-950">Send Reminder</h2>
          <form className="mt-5 grid max-w-lg gap-4">
            <input className="input" placeholder="EPFGMS/2026/000000" />
            <textarea className="input min-h-24" placeholder="Additional remarks" />
            <button type="button" className="btn-primary w-fit">
              Send reminder
            </button>
          </form>
        </Surface>
      ) : null}

      {tab === "status" ? (
        <Surface>
          <h2 className="font-semibold text-navy-950">View Status</h2>
          {refNo ? (
            <AlertBanner tone="success" title="Grievance registered" className="mt-4">
              Registration number <strong>{refNo}</strong>. Acknowledgement is sent by SMS and email.
            </AlertBanner>
          ) : (
            <form className="mt-5 grid max-w-lg gap-4">
              <input className="input" placeholder="Registration number" />
              <button type="button" className="btn-primary w-fit">
                View status
              </button>
            </form>
          )}
        </Surface>
      ) : null}

      {tab === "upload" ? (
        <Surface>
          <h2 className="font-semibold text-navy-950">Upload Grievance Document</h2>
          <form className="mt-5 grid max-w-lg gap-4">
            <input className="input" placeholder="Registration number" />
            <input className="input" type="file" />
            <button type="button" className="btn-primary w-fit">
              Upload
            </button>
          </form>
        </Surface>
      ) : null}
    </div>
  );
}
