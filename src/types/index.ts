export type Locale =
  | "en"
  | "hi"
  | "ta"
  | "te"
  | "bn"
  | "mr"
  | "gu"
  | "kn"
  | "ml"
  | "pa";

export type ClaimType =
  | "form-19"
  | "form-10c"
  | "form-10d"
  | "form-31"
  | "form-13"
  | "death-claim";

export type ClaimStatus = "draft" | "submitted" | "under-review" | "settled" | "rejected";

export type KycStatus = "verified" | "pending" | "rejected";

export interface MemberIdAccount {
  memberId: string;
  establishmentName: string;
  establishmentCode: string;
  dateOfJoining: string;
  dateOfExit: string | null;
  isCurrent: boolean;
  employeeShare: number;
  employerShare: number;
  pensionShare: number;
  interest: number;
}

export interface PassbookEntry {
  wageMonth: string;
  month: number;
  year: number;
  employeeShare: number;
  employerShare: number;
  pensionShare: number;
  interest: number;
  remarks: string;
}

export interface ClaimRecord {
  id: string;
  type: ClaimType;
  title: string;
  amount: number;
  status: ClaimStatus;
  submittedOn: string;
  lastUpdated: string;
  memberId: string;
}

export interface ProfileDetails {
  name: string;
  fatherName: string;
  gender: "Male" | "Female" | "Other";
  dateOfBirth: string;
  mobile: string;
  email: string;
  aadhaar: string;
  pan: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
}

export interface Nominee {
  id: string;
  name: string;
  relation: string;
  share: number;
  dob: string;
}

export interface MemberSession {
  uan: string;
  name: string;
  lastLogin: string;
  selectedMemberId: string;
  accounts: MemberIdAccount[];
  profile: ProfileDetails;
  nominees: Nominee[];
  claims: ClaimRecord[];
  kyc: {
    aadhaar: KycStatus;
    pan: KycStatus;
    bank: KycStatus;
  };
}

export interface AlertItem {
  id: string;
  tone: "info" | "success" | "warning" | "danger";
  title: string;
  body: string;
  date: string;
  pinned?: boolean;
}
