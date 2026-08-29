import type { AlertItem, MemberSession, PassbookEntry } from "@/types";
import { CALENDAR_MONTHS } from "@/lib/months";

export const DEMO_UAN = "100012345678";
export const DEMO_PASSWORD = "Demo@1234";

function monthEntries(year: number, startMonth: number, endMonth: number): PassbookEntry[] {
  const rows: PassbookEntry[] = [];
  for (let month = startMonth; month <= endMonth; month += 1) {
    const label = CALENDAR_MONTHS[month - 1].en;
    rows.push({
      wageMonth: `${label} ${year}`,
      month,
      year,
      employeeShare: 1800,
      employerShare: 1034,
      pensionShare: 766,
      interest: month === 3 ? 12450 : 0,
      remarks: month === 3 ? "Annual interest credited" : "Monthly contribution",
    });
  }
  return rows;
}

export const mockPassbooks: Record<string, PassbookEntry[]> = {
  MHBNG00451230000012345: [
    ...monthEntries(2024, 4, 12),
    ...monthEntries(2025, 1, 3),
    ...monthEntries(2025, 4, 12),
    ...monthEntries(2026, 1, 7),
  ],
  DLCPM00219880000055621: [
    ...monthEntries(2021, 6, 12),
    ...monthEntries(2022, 1, 12),
    ...monthEntries(2023, 1, 8),
  ],
};

export const demoSession: MemberSession = {
  uan: DEMO_UAN,
  name: "Ananya Sharma",
  lastLogin: "28 Aug 2026, 10:14 AM",
  selectedMemberId: "MHBNG00451230000012345",
  accounts: [
    {
      memberId: "MHBNG00451230000012345",
      establishmentName: "Nimbus Analytics Pvt. Ltd.",
      establishmentCode: "MH/BAN/45123",
      dateOfJoining: "12 Apr 2024",
      dateOfExit: null,
      isCurrent: true,
      employeeShare: 46800,
      employerShare: 26884,
      pensionShare: 19916,
      interest: 12450,
    },
    {
      memberId: "DLCPM00219880000055621",
      establishmentName: "Northwind Consulting LLP",
      establishmentCode: "DL/CPM/21988",
      dateOfJoining: "03 Jun 2021",
      dateOfExit: "31 Aug 2023",
      isCurrent: false,
      employeeShare: 86400,
      employerShare: 49600,
      pensionShare: 36800,
      interest: 21420,
    },
  ],
  profile: {
    name: "Ananya Sharma",
    fatherName: "Rajesh Sharma",
    gender: "Female",
    dateOfBirth: "1996-09-14",
    mobile: "98100 11223",
    email: "ananya.sharma@example.com",
    aadhaar: "XXXX XXXX 4521",
    pan: "BKSPA1234L",
    address: "14, Lotus Residency, Andheri East",
    city: "Mumbai",
    state: "Maharashtra",
    pincode: "400069",
    bankName: "State Bank of India",
    accountNumber: "XXXXXX7812",
    ifsc: "SBIN0000456",
  },
  nominees: [
    { id: "n1", name: "Rajesh Sharma", relation: "Father", share: 50, dob: "1968-02-11" },
    { id: "n2", name: "Meera Sharma", relation: "Mother", share: 50, dob: "1971-07-22" },
  ],
  claims: [
    {
      id: "CLM-2025-01482",
      type: "form-31",
      title: "PF Advance — Medical treatment",
      amount: 25000,
      status: "settled",
      submittedOn: "12 Nov 2025",
      lastUpdated: "28 Nov 2025",
      memberId: "MHBNG00451230000012345",
    },
  ],
  kyc: {
    aadhaar: "verified",
    pan: "verified",
    bank: "verified",
  },
};

export const publicAlerts: AlertItem[] = [
  {
    id: "a1",
    tone: "warning",
    title: "Passbook ledger posting",
    body: "Wage months September–October 2025 are being posted after the ECR upgrade. Temporary non-visibility of a few contributions is expected.",
    date: "26 Aug 2026",
    pinned: true,
  },
  {
    id: "a2",
    tone: "info",
    title: "e-Nomination is mandatory",
    body: "Filing of nominations by members is mandatory under the EPF Scheme. You can file or update e-Nomination during service.",
    date: "18 Aug 2026",
    pinned: true,
  },
  {
    id: "a3",
    tone: "success",
    title: "Digital Life Certificate",
    body: "Pensioners can submit Jeevan Pramaan from home using Facial Authentication Technology.",
    date: "04 Aug 2026",
  },
  {
    id: "a4",
    tone: "danger",
    title: "Stay alert against fraud",
    body: "EPFO never asks for UAN, password, Aadhaar, PAN, bank details or OTP on call, WhatsApp or social media.",
    date: "01 Aug 2026",
  },
];

export const whatsNew = [
  {
    id: "n1",
    title: "Constitution of a fresh panel of Advocates to represent EPFO before various legal forums situated in Uttarakhand State (Block year 2026 to 2029)",
    date: "2026",
    href: "/news",
  },
  {
    id: "n2",
    title: "Venue Details of Nidhi Aapke Nikat 2.0 camps — 27th March 2026",
    date: "Mar 2026",
    href: "/news",
  },
  {
    id: "n3",
    title: "Constitution of fresh panel of Advocates to represent EPFO before various legal fora situated in Delhi State (Block year 2026 to 2029)",
    date: "2026",
    href: "/news",
  },
  {
    id: "n4",
    title: "Empanelment of Advocates for Haryana Zone for Block Year 2026–28 (till 31.12.2028)",
    date: "2026",
    href: "/news",
  },
  {
    id: "n5",
    title: "Venue Details of Nidhi Aapke Nikat 2.0 camps — 27th February 2026",
    date: "Feb 2026",
    href: "/news",
  },
  {
    id: "n6",
    title: "NOTICE INVITING APPLICATION FOR EMPANELMENT OF ADVOCATES FOR BLOCK YEAR 2026-29 FOR EPFO, TELANGANA ZONE",
    date: "2026",
    href: "/news",
  },
  {
    id: "n7",
    title: "Expression of Interest (EOI) for Empanelment of Chartered Accountant Firms — Regional Office, Ranchi",
    date: "2026",
    href: "/news",
  },
  {
    id: "n8",
    title: "A new functionality on Unified Portal has been launched to facilitate members and Employers to submit Member profile updation requests online",
    date: "2026",
    href: "/news",
  },
];

export const offices = [
  "Agartala",
  "Agra",
  "Ahmedabad",
  "Akola",
  "Ambattur",
  "Amritsar",
  "Aurangabad",
  "Bandra",
  "Bengaluru",
  "Bareilly",
  "Barrackpore",
  "Bhopal",
  "Bhubaneswar",
  "Bommasandra",
  "Chandigarh",
  "Chennai",
  "Coimbatore",
  "Dehradun",
  "Delhi (North)",
  "Delhi (South)",
  "Faridabad",
  "Goa",
  "Gurugram",
  "Guwahati",
  "Hyderabad",
  "Indore",
  "Jaipur",
  "Kanpur",
  "Kochi",
  "Kolkata",
  "Lucknow",
  "Ludhiana",
  "Mumbai",
  "Nagpur",
  "Noida",
  "Patna",
  "Peenya",
  "Puducherry",
  "Pune",
  "Raipur",
  "Ranchi",
  "Surat",
  "Thane",
  "Thiruvananthapuram",
  "Vadodara",
  "Visakhapatnam",
].sort((a, b) => a.localeCompare(b));

export const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
].sort((a, b) => a.localeCompare(b));
