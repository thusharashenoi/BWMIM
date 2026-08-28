"use client";

import { ContentPage } from "@/components/layout/content-page";

export default function RecruitmentsPage() {
  return (
    <ContentPage crumbs={[{ label: "Recruitments" }]} title="Recruitments">
      <p>
        EPFO recruits Social Security Assistants, Stenographers and other cadres. Departmental examinations (LDCE)
        for Section Supervisor and LDC / JSA are conducted with the National Testing Agency. Commissioners and
        Enforcement Officers / Accounts Officers are recruited through the Union Public Service Commission, besides
        promotion from the staff cadre.
      </p>
      <ul>
        <li>Appointment to the post of Social Security Assistant (Direct Recruitment) — Level-5</li>
        <li>Stenographer (Group C) Recruitment Examination</li>
        <li>LDCE for Section Supervisor and LDC / Junior Secretariat Assistant — NTA</li>
        <li>Deputation vacancies notified from time to time on the EPFO website</li>
      </ul>
    </ContentPage>
  );
}
