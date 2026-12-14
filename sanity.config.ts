"use client";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes, sectionNames, sectionId } from "./cms/schema";

const sectionTypeNames = new Set(sectionNames.map((n) => `section_${n}`));
const GROUPS: [string, string[]][] = [
  ["Site-wide", ["siteText", "nav", "ui", "footer", "formCopy", "divisions", "contactPage"]],
  ["Home", ["home"]],
  ["About", ["about"]],
  ["Partners", ["partnersPage", "outRiftMediaPartner"]],
  ["Wellbeing", ["wellbeingPathways", "wellbeingStrings", "wellnessProgrammes"]],
  ["Consulting", ["consulting", "consultingDetail", "consultingExamples", "consultingMatcher", "consultingTraining", "featuredConsultingOffers", "fractionalLeadershipOffer", "processLedAiOffer", "consultingOfferOptions"]],
  ["Service catalogue", ["catalogue", "aiSolutions", "prices"]],
  ["Workforce & Education", ["workforceStrings", "studyProgrammes"]],
  ["Area & landing pages", ["areaPages", "landingContent"]],
  ["Other pages", ["pages", "legalPages"]],
];

export default defineConfig({
  name: "vivum",
  title: "VIVUM Content",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "lflok4yt",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/studio",
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list().title("VIVUM").items([
          S.listItem().title("Events").schemaType("event").child(S.documentTypeList("event").title("Events")),
          S.divider(),
          ...GROUPS.map(([title, names]) =>
            S.listItem().title(title).child(
              S.list().title(title).items(
                names.map((n) =>
                  S.listItem().title(n.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()))
                    .id(n)
                    .child(S.document().schemaType(`section_${n}`).documentId(sectionId(n, "en")).title(n)),
                ),
              ),
            ),
          ),
        ]),
    }),
    visionTool({ defaultApiVersion: "2025-02-19" }),
  ],
  document: {
    // Section documents are created by the seed script, one per section and language: no new/duplicate/delete.
    newDocumentOptions: (prev) => prev.filter((o) => !sectionTypeNames.has(o.templateId)),
    actions: (prev, { schemaType }) => (sectionTypeNames.has(schemaType) ? prev.filter((a) => !["delete", "duplicate", "unpublish"].includes(a.action ?? "")) : prev),
  },
});
