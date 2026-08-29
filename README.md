# EPFO portal redesign (BWMIM)

Interactive prototype of a unified EPFO member experience. Next.js 15, React 19, TypeScript, Tailwind. Not the live government site ([epfindia.gov.in](https://www.epfindia.gov.in)).

One UAN session covers Member e-Sewa, Passbook, and EPFiGMS. Data is mock and stored in `localStorage`.

## Run

```bash
cd BWMIM
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| | |
| --- | --- |
| Demo UAN | `100012345678` |
| Password | `Demo@1234` |
| Demo OTP | `123456` |

## What this branch implements

### Single member workspace
- One login for portal, passbook, and grievances (no second sign-in).
- Nav: Overview, Passbook, Online Services, Claims, Grievances, Profile.
- Back link on nested screens (forms, profile editors, lite passbook, online-service children).
- e-Nomination lives under Online Services, not as a top-level tab.

### Dashboard
- Welcome greeting (localized; English is “Welcome, {name}”).
- Identity + KYC chips, corpus snapshot, pending tasks, recent activity, alerts.
- Embedded **Passbook Lite** (last six wage months).
- Shortcuts to UAN card, manage profile, claims, grievances.

### Profile
- **UAN card** — printable identity card (`/member/profile/uan-card`).
- **Manage** — personal, contact, KYC, bank, member IDs, each on its own page.
- Profile sub-nav on every profile route. Completeness checklist on the hub.

### Passbook Lite vs Passbook vs Archive
| Surface | Purpose |
| --- | --- |
| **Passbook Lite** (`/member/passbook/lite`) | Last six posted months for the selected member ID. Dashboard snapshot. |
| **Passbook** (`/member/passbook`) | Full reconciled ledger: all years, interest, print, claim status. |
| **Archive** (`/member/archive`) | Closed member IDs, pre-UAN / legacy ledgers — not mixed into the live book. |

### Online Services
Hub at `/member/online-services` with search. Includes:
- Service history
- PF transfer (Form 13 / auto-transfer wizard + OTP)
- Scheme certificate view / surrender
- Claims, nomination, passbook variants

### Claims
Intent-based hub (composite Aadhaar / Non-Aadhaar, Form 10D, Form 31, death, Form 13 → transfer). Multi-step file: eligibility, details, bank + document metadata, declaration, OTP. Drafts persist. Track with search, timeline, documents, settlement.

### Grievances
Member EPFiGMS: register (prefill UAN/office), OTP, attachments (metadata only), status timeline, reminders, extra docs, feedback. Same records if you enter from the public grievance page while signed in.

### e-Nomination
Family declaration, nominee CRUD, 100% share check, guardian for minors, Aadhaar OTP e-sign, acknowledgement, later update.

### Alerts
Inbox of official notices + workflow events. Read/unread, pin, filters, mark all read, bell badge.

### Languages
Switcher: English, Hindi, Tamil, Telugu, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi. UI chrome and dictionary strings are translated; numbers, UAN/OTP/demo credentials, and abbreviations (UAN, EPFO, KYC, EPFiGMS) stay as-is.

## Notes
- Prototype only — no real EPFO transactions or file upload storage.
- Older saved sessions are migrated when the mock schema grows.
- Person A/B route tags remain in `src/lib/data/navigation.ts`.
