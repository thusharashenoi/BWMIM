import type { Locale } from "@/types";
import { en as publicEn, type Dictionary as PublicDictionary } from "@/lib/i18n/en";
import { applyMap } from "@/lib/i18n/tree";
import hiMessages from "@/lib/i18n/messages/hi.json";
import bnMessages from "@/lib/i18n/messages/bn.json";
import taMessages from "@/lib/i18n/messages/ta.json";
import teMessages from "@/lib/i18n/messages/te.json";
import mrMessages from "@/lib/i18n/messages/mr.json";
import guMessages from "@/lib/i18n/messages/gu.json";
import knMessages from "@/lib/i18n/messages/kn.json";
import mlMessages from "@/lib/i18n/messages/ml.json";
import paMessages from "@/lib/i18n/messages/pa.json";
import { bn } from "@/lib/i18n/locales/bn";
import { gu } from "@/lib/i18n/locales/gu";
import { kn } from "@/lib/i18n/locales/kn";
import { ml } from "@/lib/i18n/locales/ml";
import { mr } from "@/lib/i18n/locales/mr";
import { pa } from "@/lib/i18n/locales/pa";
import { ta } from "@/lib/i18n/locales/ta";
import { te } from "@/lib/i18n/locales/te";
import { screensEn, type ScreensDictionary } from "@/lib/i18n/screens/en";
import { screensBn } from "@/lib/i18n/screens/bn";
import { screensGu } from "@/lib/i18n/screens/gu";
import { screensHi } from "@/lib/i18n/screens/hi";
import { screensKn } from "@/lib/i18n/screens/kn";
import { screensMl } from "@/lib/i18n/screens/ml";
import { screensMr } from "@/lib/i18n/screens/mr";
import { screensPa } from "@/lib/i18n/screens/pa";
import { screensTa } from "@/lib/i18n/screens/ta";
import { screensTe } from "@/lib/i18n/screens/te";
import { servicesEn, type ServicesDictionary } from "@/lib/i18n/services/en";
import { servicesBn } from "@/lib/i18n/services/bn";
import { servicesGu } from "@/lib/i18n/services/gu";
import { servicesHi } from "@/lib/i18n/services/hi";
import { servicesKn } from "@/lib/i18n/services/kn";
import { servicesMl } from "@/lib/i18n/services/ml";
import { servicesMr } from "@/lib/i18n/services/mr";
import { servicesPa } from "@/lib/i18n/services/pa";
import { servicesTa } from "@/lib/i18n/services/ta";
import { servicesTe } from "@/lib/i18n/services/te";
import { grievanceDeskEn, type GrievanceDeskDictionary } from "@/lib/i18n/grievance-desk/en";
import { grievanceDeskBn } from "@/lib/i18n/grievance-desk/bn";
import { grievanceDeskGu } from "@/lib/i18n/grievance-desk/gu";
import { grievanceDeskHi } from "@/lib/i18n/grievance-desk/hi";
import { grievanceDeskKn } from "@/lib/i18n/grievance-desk/kn";
import { grievanceDeskMl } from "@/lib/i18n/grievance-desk/ml";
import { grievanceDeskMr } from "@/lib/i18n/grievance-desk/mr";
import { grievanceDeskPa } from "@/lib/i18n/grievance-desk/pa";
import { grievanceDeskTa } from "@/lib/i18n/grievance-desk/ta";
import { grievanceDeskTe } from "@/lib/i18n/grievance-desk/te";
import { seedEn, type SeedDictionary } from "@/lib/i18n/seed/en";
import { seedBn } from "@/lib/i18n/seed/bn";
import { seedGu } from "@/lib/i18n/seed/gu";
import { seedHi } from "@/lib/i18n/seed/hi";
import { seedKn } from "@/lib/i18n/seed/kn";
import { seedMl } from "@/lib/i18n/seed/ml";
import { seedMr } from "@/lib/i18n/seed/mr";
import { seedPa } from "@/lib/i18n/seed/pa";
import { seedTa } from "@/lib/i18n/seed/ta";
import { seedTe } from "@/lib/i18n/seed/te";

/** Chrome, navigation and page-level copy shared by every locale pack. */
export const enBase = {
  brand: {
    org: "Employees' Provident Fund Organisation",
    orgHi: "कर्मचारी भविष्य निधि संगठन",
    ministry: "Ministry of Labour & Employment, Government of India",
    skip: "Skip to main content",
    search: "Search services, forms, offices",
    login: "Member login",
    logout: "Sign out",
    unifiedHint: "One login for Member Portal, Passbook and Grievances",
  },
  nav: {
    home: "Home",
    about: "About EPFO",
    aboutUs: "About us",
    history: "History",
    organisation: "Organisation structure",
    cbt: "Central Board of Trustees",
    whosWho: "Who's who",
    services: "Our services",
    forEmployees: "For employees",
    forEmployers: "For employers",
    forPensioners: "For pensioners",
    forIw: "For international workers",
    online: "Online services",
    memberPortal: "Member e-Sewa",
    employerPortal: "Employer e-Sewa",
    passbook: "Member passbook",
    pensionersPortal: "Pensioners' portal",
    pensionCalc: "Pension calculator",
    edliCalc: "EDLI calculator",
    estSearch: "Establishment search",
    knowUan: "Know your UAN",
    downloads: "Downloads",
    misc: "Miscellaneous",
    rti: "RTI",
    tenders: "Tenders",
    recruitments: "Recruitments",
    grievance: "Grievance (EPFiGMS)",
    charter: "Citizen's charter",
    faq: "FAQs",
    contact: "Contact us",
  },
  member: {
    dashboard: "Dashboard",
    overview: "Overview",
    onlineServices: "Online Services",
    passbook: "Passbook",
    passbookLite: "Passbook Lite",
    claims: "Claims",
    profile: "Profile",
    uanCard: "UAN card",
    manageProfile: "Manage",
    profileOverview: "Overview",
    profileNav: "Profile sections",
    personal: "Personal",
    contact: "Contact",
    kyc: "KYC",
    bank: "Bank",
    back: "Back",
    nomination: "e-Nomination",
    alerts: "Alerts",
    archive: "Archive & old data",
    grievance: "Grievances",
    memberId: "Member ID",
    selectMember: "Select member ID",
    oldData: "View archived records",
    loading: "Loading your session…",
    navAria: "Member services",
    unreadAlerts: "{count} unread alerts",
    currentAccount: "current",
    pages: {
      dashboardTitle: "Welcome, {name}",
      dashboardDescription: "Review what needs attention, check recent activity and continue a service.",
      onlineServicesTitle: "Online Services",
      onlineServicesDescription: "Find records, submit requests and follow their status from one authenticated workspace.",
      passbookTitle: "EPF Passbook & Claim Status",
      passbookLiteTitle: "Passbook Lite",
      passbookLiteDescription: "See the last six posted wage months without opening the full ledger.",
      profileTitle: "Profile",
      profileDescription: "View your UAN card or manage personal, contact, KYC and bank details.",
      uanCardTitle: "UAN card",
      uanCardDescription: "Printable identity card with UAN, personal details and linked member IDs.",
      claimsTitle: "Claims",
      trackClaimsTitle: "Track claims",
      alertsTitle: "Notifications",
      serviceHistoryTitle: "Service history",
      transferTitle: "Transfer PF account",
      certificateTitle: "Scheme certificate",
      nominationTitle: "e-Nomination",
      grievanceTitle: "Grievances",
    },
  },
  login: {
    title: "Unified member sign in",
    subtitle: "Sign in once. This session opens Member e-Sewa, Passbook and EPFiGMS grievances together.",
    uan: "UAN number",
    uanHint: "12-digit Universal Account Number. Pasting is allowed.",
    password: "Password",
    captcha: "Verification",
    captchaRefresh: "New puzzle",
    captchaPrompt: "What is {a} + {b}?",
    captchaWrong: "Verification answer is incorrect. Please try again.",
    captchaRequired: "Complete the verification to continue.",
    signIn: "Sign in",
    reset: "Clear",
    forgot: "Forgot password",
    activate: "Activate UAN",
    demo: "Demo login: UAN 100012345678 · Password Demo@1234",
    wrongPassword: "The UAN and password do not match. Check both and try again. After 5 failed attempts the account is locked for 30 minutes.",
    invalidUan: "Enter a valid 12-digit UAN. You can paste it from SMS or your salary slip.",
    success: "Signed in. Opening your dashboard.",
  },
  home: {
    kicker: "Social security for India's workforce",
    headline: "Your PF, pension and insurance — in one place.",
    lede: "Check your passbook, file claims, update KYC and calculate benefits without bouncing between portals.",
    ctaMember: "Open member portal",
    ctaPassbook: "View passbook",
    statsAccounts: "Member accounts",
    statsOffices: "Field offices",
    statsSchemes: "Schemes administered",
    servicesTitle: "Most used services",
    audienceTitle: "Choose your path",
    newsTitle: "What's new",
    alertsTitle: "Notices",
  },
  common: {
    readMore: "Read more",
    goHome: "Back to home",
    goDashboard: "Back to dashboard",
    save: "Save changes",
    saved: "Changes saved.",
    cancel: "Cancel",
    continue: "Continue",
    download: "Download",
    filter: "Filter",
    all: "All",
    status: "Status",
    amount: "Amount",
    date: "Date",
    required: "This field is required.",
    comingSoon: "This section is scaffolded for the team. Replace mock copy with production content.",
    sessionKept: "Your session is still active. You do not need to sign in again.",
    language: "Language",
    ownerA: "Person A",
    ownerB: "Person B",
  },
  errors: {
    pageTitle: "This page could not be loaded",
    pageBody: "Something went wrong while rendering this screen. Your login is still valid.",
    notFound: "We could not find that page.",
    notFoundBody: "The link may be outdated, or the service path has moved in this redesign.",
  },
};

export type BaseDictionary = typeof enBase;

/** A locale pack is its base copy plus the independently translated namespaces. */
export type Dictionary = PublicDictionary & BaseDictionary & {
  screens: ScreensDictionary;
  services: ServicesDictionary;
  seed: SeedDictionary;
  grievanceDesk: GrievanceDeskDictionary;
};

export const hiBase: BaseDictionary = {
  brand: {
    org: "कर्मचारी भविष्य निधि संगठन",
    orgHi: "Employees' Provident Fund Organisation",
    ministry: "श्रम एवं रोजगार मंत्रालय, भारत सरकार",
    skip: "मुख्य सामग्री पर जाएँ",
    search: "सेवाएँ, फ़ॉर्म, कार्यालय खोजें",
    login: "सदस्य लॉगिन",
    logout: "साइन आउट",
    unifiedHint: "सदस्य पोर्टल, पासबुक और शिकायत के लिए एक ही लॉगिन",
  },
  nav: {
    home: "मुखपृष्ठ",
    about: "ईपीएफओ परिचय",
    aboutUs: "हमारे बारे में",
    history: "इतिहास",
    organisation: "संगठन संरचना",
    cbt: "केंद्रीय न्यासी बोर्ड",
    whosWho: "कौन कौन है",
    services: "हमारी सेवाएँ",
    forEmployees: "कर्मचारियों के लिए",
    forEmployers: "नियोक्ताओं के लिए",
    forPensioners: "पेंशनभोगियों के लिए",
    forIw: "अंतरराष्ट्रीय कर्मियों के लिए",
    online: "ऑनलाइन सेवाएँ",
    memberPortal: "सदस्य ई-सेवा",
    employerPortal: "नियोक्ता ई-सेवा",
    passbook: "सदस्य पासबुक",
    pensionersPortal: "पेंशनभोगी पोर्टल",
    pensionCalc: "पेंशन कैलकुलेटर",
    edliCalc: "ईडीएलआई कैलकुलेटर",
    estSearch: "प्रतिष्ठान खोज",
    knowUan: "अपना यूएएन जानें",
    downloads: "डाउनलोड",
    misc: "विविध",
    rti: "आरटीआई",
    tenders: "निविदाएँ",
    recruitments: "भर्तियाँ",
    grievance: "शिकायत (EPFiGMS)",
    charter: "नागरिक अधिकार पत्र",
    faq: "अक्सर पूछे जाने वाले प्रश्न",
    contact: "संपर्क",
  },
  member: {
    dashboard: "डैशबोर्ड",
    overview: "अवलोकन",
    onlineServices: "ऑनलाइन सेवाएँ",
    passbook: "पासबुक",
    passbookLite: "पासबुक लाइट",
    claims: "दावे",
    profile: "प्रोफ़ाइल",
    uanCard: "यूएएन कार्ड",
    manageProfile: "प्रबंधित करें",
    profileOverview: "अवलोकन",
    profileNav: "प्रोफ़ाइल अनुभाग",
    personal: "व्यक्तिगत",
    contact: "संपर्क",
    kyc: "केवाईसी",
    bank: "बैंक",
    back: "वापस",
    nomination: "ई-नामांकन",
    alerts: "सूचनाएँ",
    archive: "पुरालेख एवं पुराना डेटा",
    grievance: "शिकायतें",
    memberId: "सदस्य आईडी",
    selectMember: "सदस्य आईडी चुनें",
    oldData: "संग्रहित रिकॉर्ड देखें",
    loading: "आपका सत्र लोड हो रहा है…",
    navAria: "सदस्य सेवाएँ",
    unreadAlerts: "{count} अपठित सूचनाएँ",
    currentAccount: "वर्तमान",
    pages: {
      dashboardTitle: "स्वागत है, {name}",
      dashboardDescription: "ज़रूरी काम देखें, हाल की गतिविधि जाँचें और किसी सेवा को जारी रखें।",
      onlineServicesTitle: "ऑनलाइन सेवाएँ",
      onlineServicesDescription: "एक सुरक्षित कार्यस्थल से रिकॉर्ड खोजें, अनुरोध जमा करें और उनकी स्थिति देखें।",
      passbookTitle: "ईपीएफ पासबुक और दावा स्थिति",
      passbookLiteTitle: "पासबुक लाइट",
      passbookLiteDescription: "पूरी लेजर खोले बिना पिछले छह पोस्ट किए गए वेतन महीनों को देखें।",
      profileTitle: "प्रोफ़ाइल",
      profileDescription: "अपना यूएएन कार्ड देखें या व्यक्तिगत, संपर्क, केवाईसी और बैंक विवरण प्रबंधित करें।",
      uanCardTitle: "यूएएन कार्ड",
      uanCardDescription: "यूएएन, व्यक्तिगत विवरण और लिंक की गई सदस्य आईडी वाला प्रिंट करने योग्य पहचान पत्र।",
      claimsTitle: "दावे",
      trackClaimsTitle: "दावों की स्थिति देखें",
      alertsTitle: "सूचनाएँ",
      serviceHistoryTitle: "सेवा इतिहास",
      transferTitle: "पीएफ खाता स्थानांतरण",
      certificateTitle: "योजना प्रमाणपत्र",
      nominationTitle: "ई-नामांकन",
      grievanceTitle: "शिकायतें",
    },
  },
  login: {
    title: "एकीकृत सदस्य साइन इन",
    subtitle: "एक बार साइन इन करें। यही सत्र सदस्य ई-सेवा, पासबुक और EPFiGMS शिकायत खोलता है।",
    uan: "यूएएन संख्या",
    uanHint: "12 अंकों का यूनिवर्सल अकाउंट नंबर। पेस्ट किया जा सकता है।",
    password: "पासवर्ड",
    captcha: "सत्यापन",
    captchaRefresh: "नया प्रश्न",
    captchaPrompt: "{a} + {b} कितना है?",
    captchaWrong: "सत्यापन उत्तर गलत है। कृपया पुनः प्रयास करें।",
    captchaRequired: "जारी रखने के लिए सत्यापन पूरा करें।",
    signIn: "साइन इन",
    reset: "साफ़ करें",
    forgot: "पासवर्ड भूल गए",
    activate: "यूएएन सक्रिय करें",
    demo: "डेमो लॉगिन: यूएएन 100012345678 · पासवर्ड Demo@1234",
    wrongPassword: "यूएएन और पासवर्ड मेल नहीं खाते। दोनों जाँचें और पुनः प्रयास करें। 5 असफल प्रयासों के बाद खाता 30 मिनट के लिए लॉक हो जाएगा।",
    invalidUan: "मान्य 12 अंकों का यूएएन दर्ज करें। आप इसे एसएमएस या वेतन पर्ची से पेस्ट कर सकते हैं।",
    success: "साइन इन सफल। आपका डैशबोर्ड खुल रहा है।",
  },
  home: {
    kicker: "भारत के कार्यबल के लिए सामाजिक सुरक्षा",
    headline: "आपका पीएफ, पेंशन और बीमा — एक जगह।",
    lede: "पोर्टल बदलने की ज़रूरत के बिना पासबुक देखें, दावे करें, केवाईसी अपडेट करें और लाभ की गणना करें।",
    ctaMember: "सदस्य पोर्टल खोलें",
    ctaPassbook: "पासबुक देखें",
    statsAccounts: "सदस्य खाते",
    statsOffices: "क्षेत्रीय कार्यालय",
    statsSchemes: "प्रशासित योजनाएँ",
    servicesTitle: "सबसे उपयोगी सेवाएँ",
    audienceTitle: "अपना मार्ग चुनें",
    newsTitle: "नई सूचनाएँ",
    alertsTitle: "नोटिस",
  },
  common: {
    readMore: "और पढ़ें",
    goHome: "मुखपृष्ठ पर जाएँ",
    goDashboard: "डैशबोर्ड पर जाएँ",
    save: "परिवर्तन सहेजें",
    saved: "परिवर्तन सहेजे गए।",
    cancel: "रद्द करें",
    continue: "जारी रखें",
    download: "डाउनलोड",
    filter: "फ़िल्टर",
    all: "सभी",
    status: "स्थिति",
    amount: "राशि",
    date: "तिथि",
    required: "यह फ़ील्ड आवश्यक है।",
    comingSoon: "यह खंड टीम के लिए तैयार किया गया है। डेमो पाठ को उत्पादन सामग्री से बदलें।",
    sessionKept: "आपका सत्र अभी भी सक्रिय है। पुनः साइन इन करने की आवश्यकता नहीं है।",
    language: "भाषा",
    ownerA: "व्यक्ति A",
    ownerB: "व्यक्ति B",
  },
  errors: {
    pageTitle: "यह पृष्ठ लोड नहीं हो सका",
    pageBody: "इस स्क्रीन को दिखाने में समस्या हुई। आपका लॉगिन अभी भी मान्य है।",
    notFound: "वह पृष्ठ नहीं मिला।",
    notFoundBody: "लिंक पुराना हो सकता है, या इस रीडिज़ाइन में सेवा का पथ बदल गया है।",
  },
};

function deepMerge<T extends object, U extends object>(base: T, override: U): T & U {
  const result = { ...base } as Record<string, unknown>;
  for (const [key, value] of Object.entries(override)) {
    const current = result[key];
    result[key] =
      current &&
      value &&
      typeof current === "object" &&
      typeof value === "object" &&
      !Array.isArray(current) &&
      !Array.isArray(value)
        ? deepMerge(current, value)
        : value;
  }
  return result as T & U;
}

const compose = (
  publicDictionary: PublicDictionary,
  base: BaseDictionary,
  screens: ScreensDictionary,
  services: ServicesDictionary,
  seed: SeedDictionary,
  grievanceDesk: GrievanceDeskDictionary,
): Dictionary => ({
  ...deepMerge(publicDictionary, base),
  screens,
  services,
  seed,
  grievanceDesk,
});

const publicLocales = {
  hi: applyMap(publicEn, hiMessages),
  bn: applyMap(publicEn, bnMessages),
  ta: applyMap(publicEn, taMessages),
  te: applyMap(publicEn, teMessages),
  mr: applyMap(publicEn, mrMessages),
  gu: applyMap(publicEn, guMessages),
  kn: applyMap(publicEn, knMessages),
  ml: applyMap(publicEn, mlMessages),
  pa: applyMap(publicEn, paMessages),
};

export const en = compose(publicEn, enBase, screensEn, servicesEn, seedEn, grievanceDeskEn);

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  hi: compose(publicLocales.hi, hiBase, screensHi, servicesHi, seedHi, grievanceDeskHi),
  ta: compose(publicLocales.ta, ta, screensTa, servicesTa, seedTa, grievanceDeskTa),
  te: compose(publicLocales.te, te, screensTe, servicesTe, seedTe, grievanceDeskTe),
  bn: compose(publicLocales.bn, bn, screensBn, servicesBn, seedBn, grievanceDeskBn),
  mr: compose(publicLocales.mr, mr, screensMr, servicesMr, seedMr, grievanceDeskMr),
  gu: compose(publicLocales.gu, gu, screensGu, servicesGu, seedGu, grievanceDeskGu),
  kn: compose(publicLocales.kn, kn, screensKn, servicesKn, seedKn, grievanceDeskKn),
  ml: compose(publicLocales.ml, ml, screensMl, servicesMl, seedMl, grievanceDeskMl),
  pa: compose(publicLocales.pa, pa, screensPa, servicesPa, seedPa, grievanceDeskPa),
};

export const localeMeta: { id: Locale; label: string; native: string }[] = [
  { id: "en", label: "English", native: "English" },
  { id: "hi", label: "Hindi", native: "हिन्दी" },
  { id: "bn", label: "Bengali", native: "বাংলা" },
  { id: "ta", label: "Tamil", native: "தமிழ்" },
  { id: "te", label: "Telugu", native: "తెలుగు" },
  { id: "mr", label: "Marathi", native: "मराठी" },
  { id: "gu", label: "Gujarati", native: "ગુજરાતી" },
  { id: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { id: "ml", label: "Malayalam", native: "മലയാളം" },
  { id: "pa", label: "Punjabi", native: "ਪੰਜਾਬੀ" },
];

export function isLocale(value: string | null | undefined): value is Locale {
  return !!value && localeMeta.some((item) => item.id === value);
}

export function localeFromCookie(value: string | undefined): Locale {
  return isLocale(value) ? value : "en";
}

