// Every editable block of site copy, keyed by section name. Each section is one Sanity
// document (`section-<name>-<locale>`); the static values here are the seed and the fallback
// when Sanity is unreachable or a field has not been edited.
import { divisions, nav, ui, footer, formCopy } from "./en/common";
import { home } from "./en/home";
import { consulting } from "./en/consulting";
import { about } from "./en/about";
import { areaPages } from "./en/areas";
import { partnersPage, outRiftMediaPartner } from "./en/partners";
import { pages, legalPages, contactPage } from "./en/pages";
import { consultingDetail } from "./en/consulting-detail";
import { consultingExamples } from "./en/consulting-examples";
import { consultingMatcher } from "./en/consulting-matcher";
import { consultingTraining } from "./en/consulting-training";
import { featuredConsultingOffers, fractionalLeadershipOffer, processLedAiOffer, consultingOfferOptions } from "./en/consulting-offers";
import { landingContent } from "./en/landing";
import { studyProgrammes } from "./en/study-programmes";
import { wellbeingPathways, wellbeingOverview, appointmentRequest, appointmentAvailability } from "./en/wellbeing-pathways";
import { workforceCta, workforceIntroduction } from "./en/workforce";
import { siteText } from "./en/site-text";
import { catalogue, aiSolutions, prices } from "./en/catalogue";
import { wellnessProgrammes } from "./en/wellness-programmes";

/** Top-level arrays and strings are wrapped as `{ items }` / `{ value }` so every section is an object. */
export const enSections = {
  divisions: { items: divisions },
  nav, ui, footer, formCopy, siteText,
  home, consulting, about, areaPages, partnersPage,
  outRiftMediaPartner,
  pages, legalPages, contactPage,
  consultingDetail,
  consultingExamples: { items: consultingExamples },
  consultingMatcher, consultingTraining,
  featuredConsultingOffers: { items: featuredConsultingOffers },
  fractionalLeadershipOffer, processLedAiOffer,
  consultingOfferOptions: { items: consultingOfferOptions },
  landingContent,
  studyProgrammes: { items: studyProgrammes },
  wellbeingPathways: { items: wellbeingPathways },
  wellbeingStrings: { overview: wellbeingOverview, appointmentRequest, appointmentAvailability },
  workforceStrings: { cta: workforceCta, introduction: workforceIntroduction },
  catalogue, aiSolutions, prices, wellnessProgrammes,
} as const;

export type SectionName = keyof typeof enSections;
export const sectionNames = Object.keys(enSections) as SectionName[];
export const sectionId = (name: string, locale: string) => `section-${name}-${locale}`;
