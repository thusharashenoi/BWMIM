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

export type WorkflowStatus =
  | "draft"
  | "submitted"
  | "under-review"
  | "action-required"
  | "approved"
  | "settled"
  | "rejected"
  | "completed"
  | "cancelled";

export type ClaimStatus = Extract<
  WorkflowStatus,
  "draft" | "submitted" | "under-review" | "action-required" | "approved" | "settled" | "rejected"
>;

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
  purpose?: string;
  acknowledgementNumber?: string;
  claimVariant?: "aadhaar" | "non-aadhaar" | "pension" | "death";
  benefitChoice?: "withdrawal-benefit" | "scheme-certificate";
  details?: Record<string, string>;
  bankConfirmed?: boolean;
  declarationAccepted?: boolean;
  draftStep?: number;
  documents?: DocumentMetadata[];
  events?: WorkflowEvent[];
  settlement?: {
    amount: number;
    date: string;
    transactionReference: string;
  };
  decisionReason?: string;
}

export interface WorkflowEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  status?: WorkflowStatus;
}

export interface DocumentMetadata {
  id: string;
  name: string;
  category: string;
  size: number;
  mimeType: string;
  addedOn: string;
}

export interface ServiceHistoryRecord {
  memberId: string;
  establishmentName: string;
  establishmentCode: string;
  dateOfJoining: string;
  dateOfExit: string | null;
  pensionableServiceMonths: number;
  employmentStatus: "active" | "exited";
  transferStatus: "not-required" | "eligible" | "in-progress" | "transferred";
}

export interface GrievanceRecord {
  id: string;
  registrationNumber: string;
  memberId: string;
  category: string;
  subcategory: string;
  subject: string;
  description: string;
  office: string;
  status: "draft" | "registered" | "under-examination" | "resolved" | "closed";
  createdOn: string;
  updatedOn: string;
  acknowledgementNumber?: string;
  relatedType?: "claim" | "transfer" | "certificate" | "other";
  relatedReference?: string;
  documents: DocumentMetadata[];
  events: WorkflowEvent[];
  reminderCount?: number;
  lastReminderOn?: string;
  feedback?: {
    rating: number;
    comments: string;
    submittedOn: string;
  };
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
  aadhaarLastFour?: string;
  familyMemberId?: string;
  guardianName?: string;
  guardianRelation?: string;
  guardianAddress?: string;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  dob: string;
  dependent: boolean;
}

export interface NominationRecord {
  hasFamily: boolean | null;
  family: FamilyMember[];
  nominees: Nominee[];
  status: "not-started" | "draft" | "pending-esign" | "e-signed";
  lastUpdated?: string;
  esignedOn?: string;
  acknowledgementNumber?: string;
  epsNomineeId?: string | null;
  draftStep?: number;
  declarationAccepted?: boolean;
  events?: WorkflowEvent[];
}

export interface TransferRecord {
  id: string;
  acknowledgementNumber: string;
  sourceMemberId: string;
  destinationMemberId: string;
  variant: "form-13" | "auto-transfer";
  attestation: "present-employer" | "previous-employer" | "not-required";
  status: WorkflowStatus;
  submittedOn: string;
  lastUpdated: string;
  declarationAccepted: boolean;
  events: WorkflowEvent[];
}

export interface SchemeCertificate {
  id: string;
  certificateNumber: string;
  memberId: string;
  issuedOn: string;
  pensionableServiceMonths: number;
  status: "active" | "surrender-in-progress" | "surrendered";
}

export interface CertificateSurrenderRecord {
  id: string;
  acknowledgementNumber: string;
  certificateId: string;
  destinationMemberId: string;
  status: WorkflowStatus;
  submittedOn: string;
  lastUpdated: string;
  documents: DocumentMetadata[];
  events: WorkflowEvent[];
}

export interface PersonalizedAlert {
  id: string;
  category: "claim" | "grievance" | "nomination" | "transfer" | "certificate" | "kyc" | "passbook" | "notice";
  priority: "low" | "normal" | "high";
  title: string;
  body: string;
  date: string;
  href?: string;
  read: boolean;
  pinned?: boolean;
}

export interface MemberSession {
  schemaVersion?: number;
  uan: string;
  name: string;
  lastLogin: string;
  selectedMemberId: string;
  accounts: MemberIdAccount[];
  profile: ProfileDetails;
  nominees: Nominee[];
  claims: ClaimRecord[];
  serviceHistory?: ServiceHistoryRecord[];
  grievances?: GrievanceRecord[];
  nomination?: NominationRecord;
  transfers?: TransferRecord[];
  schemeCertificates?: SchemeCertificate[];
  certificateSurrenders?: CertificateSurrenderRecord[];
  alerts?: PersonalizedAlert[];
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
