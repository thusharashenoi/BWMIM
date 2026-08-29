/**
 * Canonical English text for seeded mock records (passbook remarks, claim and
 * grievance timelines, alerts, archived ledger notes).
 *
 * Seeded records store plain English so that saved `localStorage` sessions stay
 * language-neutral and keep working across schema versions. `localizeSeed` maps
 * that stored text back to a key at render time, and returns the text unchanged
 * for anything a user typed themselves.
 *
 * Values here must stay unique — the reverse lookup is keyed by the English text.
 */
export const seedEn = {
  "remark-annual-interest": "Annual interest credited",
  "remark-monthly-contribution": "Monthly contribution",

  "archive-closed-member-id":
    "Previous employment after date of exit. Kept here so the live passbook can stay focused on current service.",
  "archive-legacy-pre-uan":
    "Pre-UAN legacy PF account. These wage months are not posted in the live Member Passbook.",

  "gender-female": "Female",
  "gender-male": "Male",
  "gender-transgender": "Transgender",

  "relation-father": "Father",
  "relation-mother": "Mother",
  "relation-spouse": "Spouse",
  "relation-son": "Son",
  "relation-daughter": "Daughter",
  "relation-brother": "Brother",
  "relation-sister": "Sister",

  "claim-title-advance-medical": "PF Advance — Medical treatment",
  "claim-purpose-medical": "Medical treatment",
  "document-supporting": "Supporting document",
  "claim-event-submitted": "Claim submitted",
  "claim-event-submitted-body": "Online claim received.",
  "claim-event-approved": "Claim approved",
  "claim-event-approved-body": "Eligibility and bank verification completed.",
  "claim-event-settled": "Payment settled",
  "claim-event-settled-body": "Amount credited to the verified bank account.",
  "claim-decision-medical-limit": "Approved within the eligible medical advance limit.",

  "grievance-category-contribution": "PF contribution & passbook",
  "grievance-category-transfer": "Transfer of PF account",
  "grievance-subcategory-not-reflected": "Contribution not reflected",
  "grievance-subcategory-transfer-status": "Transfer status not updated",
  "grievance-subject-missing-contribution": "June 2026 contribution missing from passbook",
  "grievance-body-missing-contribution":
    "The contribution was deducted by the employer but is not visible in my member passbook.",
  "grievance-subject-transfer-status": "Previous service transfer status",
  "grievance-body-transfer-status":
    "My previous member ID was not shown in service history after transfer.",
  "office-bandra": "Regional Office, Bandra",
  "office-delhi-south": "Regional Office, Delhi South",
  "grievance-event-registered": "Grievance registered",
  "grievance-event-registered-body": "Complaint received and acknowledgement generated.",
  "grievance-event-routed": "Routed to field office",
  "grievance-event-routed-body": "Automatically routed using the linked member ID.",
  "grievance-event-examination": "Under examination",
  "grievance-event-examination-ledger":
    "The field office requested the establishment contribution ledger.",
  "grievance-event-registered-delhi-body": "Complaint received and routed to Delhi South.",
  "grievance-event-reconciled-body": "Member account records were reconciled.",
  "grievance-event-resolved": "Resolved",
  "grievance-event-resolved-body":
    "Previous service now appears in the member service history.",

  "nomination-event-draft": "Draft saved",
  "nomination-event-draft-body": "Family and EPF nominee details were saved for later.",

  "alert-nomination-title": "Complete e-Nomination",
  "alert-nomination-body": "Your saved nomination has not yet been Aadhaar e-signed.",
  "alert-transfer-title": "Previous service can be transferred",
  "alert-transfer-body": "Your Northwind Consulting member ID is eligible for transfer.",

  "notice-passbook-posting-title": "Passbook ledger posting",
  "notice-passbook-posting-body":
    "Wage months September–October 2025 are being posted after the ECR upgrade. Temporary non-visibility of a few contributions is expected.",
  "notice-nomination-title": "e-Nomination is mandatory",
  "notice-nomination-body":
    "Filing of nominations by members is mandatory under the EPF Scheme. You can file or update e-Nomination during service.",
  "notice-jeevan-pramaan-title": "Digital Life Certificate",
  "notice-jeevan-pramaan-body":
    "Pensioners can submit Jeevan Pramaan from home using Facial Authentication Technology.",
  "notice-fraud-title": "Stay alert against fraud",
  "notice-fraud-body":
    "EPFO never asks for UAN, password, Aadhaar, PAN, bank details or OTP on call, WhatsApp or social media.",
};

export type SeedDictionary = typeof seedEn;
