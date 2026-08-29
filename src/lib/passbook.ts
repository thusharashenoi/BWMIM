import type { PassbookEntry } from "@/types";

export function sortPassbookEntries(rows: PassbookEntry[]) {
  return [...rows].sort((a, b) => a.year - b.year || a.month - b.month);
}

/** Last N wage months — used by Passbook Lite. */
export function recentPassbookEntries(rows: PassbookEntry[], count = 6) {
  return sortPassbookEntries(rows).slice(-count);
}

export function passbookTotals(rows: PassbookEntry[]) {
  return rows.reduce(
    (acc, row) => ({
      employeeShare: acc.employeeShare + row.employeeShare,
      employerShare: acc.employerShare + row.employerShare,
      pensionShare: acc.pensionShare + row.pensionShare,
      interest: acc.interest + row.interest,
    }),
    { employeeShare: 0, employerShare: 0, pensionShare: 0, interest: 0 },
  );
}
