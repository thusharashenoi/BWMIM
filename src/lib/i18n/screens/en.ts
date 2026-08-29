import { screensEnClaims } from "@/lib/i18n/screens/en-claims";
import { screensEnCommon } from "@/lib/i18n/screens/en-common";
import { screensEnCore } from "@/lib/i18n/screens/en-core";
import { screensEnRequests } from "@/lib/i18n/screens/en-requests";

/** Member-screen copy, split into files so each namespace can be edited in isolation. */
export const screensEn = {
  ...screensEnCommon,
  ...screensEnCore,
  ...screensEnClaims,
  ...screensEnRequests,
};

export type ScreensDictionary = typeof screensEn;
