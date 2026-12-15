import { cache } from "react";
import type { Locale } from "@/i18n/config";
import { sanityQuery } from "@/lib/sanity";
import { decode, overlay } from "../../cms/shape";
import { enSections, sectionId, sectionNames, type SectionName } from "./sections";

type Sections = typeof enSections;

/** Static copy for a locale (the seed, and the fallback when Sanity has nothing). Add `me` once translated and reviewed. */
const staticSections: Record<Locale, Sections> = { en: enSections };

function build(s: Sections) {
  return {
    divisions: s.divisions.items,
    nav: s.nav, ui: s.ui, footer: s.footer, formCopy: s.formCopy, text: s.siteText,
    home: s.home, consulting: s.consulting, about: s.about, areaPages: s.areaPages,
    partnersPage: s.partnersPage, pages: s.pages, legalPages: s.legalPages, contactPage: s.contactPage,
    catalogue: s.catalogue, aiSolutions: s.aiSolutions, prices: s.prices, wellness: s.wellnessProgrammes,
    /** Copy used by area pages that was previously imported straight from src/content/en. */
    extras: {
      outRiftMediaPartner: s.outRiftMediaPartner,
      consultingDetail: s.consultingDetail,
      consultingExamples: s.consultingExamples.items,
      consultingMatcher: s.consultingMatcher,
      consultingTraining: s.consultingTraining,
      featuredConsultingOffers: s.featuredConsultingOffers.items,
      fractionalLeadershipOffer: s.fractionalLeadershipOffer,
      processLedAiOffer: s.processLedAiOffer,
      consultingOfferOptions: s.consultingOfferOptions.items,
      landingContent: s.landingContent,
      studyProgrammes: s.studyProgrammes.items,
      wellbeingPathways: s.wellbeingPathways.items,
      wellbeingOverview: s.wellbeingStrings.overview,
      appointmentRequest: s.wellbeingStrings.appointmentRequest,
      appointmentAvailability: s.wellbeingStrings.appointmentAvailability,
      workforceCta: s.workforceStrings.cta,
      workforceIntroduction: s.workforceStrings.introduction,
    },
  };
}

export type Content = ReturnType<typeof build>;

/** Static copy overlaid with whatever editors have published in Sanity (one document per section). */
export const getContent = cache(async (locale: Locale): Promise<Content> => {
  const base = staticSections[locale];
  const ids = sectionNames.map((n) => sectionId(n, locale));
  const docs = await sanityQuery<Record<string, unknown>[]>(`*[_id in $ids]`, { ids });
  const edited = new Map((docs ?? []).map((d) => [d._id as string, decode(d)]));
  const merged = Object.fromEntries(
    sectionNames.map((n: SectionName) => [n, overlay(base[n], edited.get(sectionId(n, locale)))]),
  ) as Sections;
  return build(merged);
});

export function getStaticContent(locale: Locale): Content {
  return build(staticSections[locale]);
}
