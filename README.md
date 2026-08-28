# EPFO portal redesign (BWMIM)

Base website for the EPFO UI/UX revamp. Next.js 15, React 19, TypeScript, Tailwind CSS, and Node API routes.

This is a **prototype**, not the live government portal. Official site remains [epfindia.gov.in](https://www.epfindia.gov.in).

## Run

```bash
cd BWMIM
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Demo member login: **UAN** `100012345678` · **Password** `Demo@1234`

## What this base already fixes

| Pain point | Where |
| --- | --- |
| Outdated captcha | Accessible math puzzle on `/login` |
| Claims module | `/member/claims` plus Forms 19, 10C, 10D, 31, 13, death claim, track |
| Separate member / passbook logins | One session opens both |
| UAN paste blocked | Paste enabled on login and UAN fields |
| Alerts look raw | `/member/alerts` and homepage notice cards |
| No wrong-password message | Explicit error on failed login |
| Indian languages | Language switcher (EN + HI wired; others ready) |
| Broken scroll | Sticky headers, `overflow-x` contained, page scroll on `main` |
| Error → Home asks for re-login | Session in `localStorage`; error page keeps it |
| Month order jumbled | Calendar order Jan–Dec; A–Z for offices/states/forms |
| Pension calculator dead | Working EPS formula on `/calculators/pension` |
| Pension / EDLI routes swapped | Correct paths; old aliases redirect |
| Archive button vanishes | Always in the member header |
| Profile edits all go to member ID | Separate personal / contact / KYC / bank / member-ID pages |
| Select member ID unavailable | Working selector on dashboard, passbook, claims, archive |

## Work split

**Person A — public site & content**

About, history, organisation, CBT, who's who, services for employees/employers/pensioners/IW, downloads, RTI, tenders, recruitments, grievance, citizen's charter, contact, news, establishment search, Hindi and other language copy.

**Person B — member products**

Login/session, passbook, claims, profile, e-nomination, alerts, archive, pension & EDLI calculators, employer login, pensioners' portal.

Routes are tagged in `src/lib/data/navigation.ts` (`owner: "A" | "B"`).
