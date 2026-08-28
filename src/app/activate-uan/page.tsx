"use client";

import { ContentPage } from "@/components/layout/content-page";
import { AlertBanner } from "@/components/ui/alert";

export default function ActivateUanPage() {
  return (
    <ContentPage crumbs={[{ href: "/login", label: "Member e-Sewa" }, { label: "Activate UAN" }]} title="Activate UAN / Direct UAN Allotment">
      <AlertBanner tone="danger" title="Important Update">
        The facility for Direct UAN Allotment and UAN Activation through this portal has been discontinued. You can now
        generate or activate your UAN through Aadhaar-based Face Authentication (FAT) on the UMANG App.
      </AlertBanner>
      <AlertBanner tone="info" title="महत्वपूर्ण सूचना" className="mt-4">
        इस पोर्टल के माध्यम से प्रत्यक्ष यूएएन आवंटन और यूएएन सक्रियण की सुविधा बंद कर दी गई है। अब आप आधार आधारित फेस
        ऑथेंटिकेशन के माध्यम से यूएएन UMANG ऐप पर जनरेट / सक्रिय कर सकते हैं।
      </AlertBanner>
      <h2>To proceed</h2>
      <ul>
        <li>Download the UMANG App from the Google Play Store or Apple App Store.</li>
        <li>Select EPFO Services.</li>
        <li>
          Choose “UAN Allotment and Activation” or “UAN Activation” under “UAN Services Through Face Auth” and follow
          the instructions.
        </li>
      </ul>
      <p>
        For assistance, contact <strong>14470</strong> (EPFO Helpdesk).
      </p>
    </ContentPage>
  );
}
