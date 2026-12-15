import type { Content } from "@/content";
import { ExamplesGrid } from "./ExamplesGrid";

/** Illustrative engagements as a filterable, ruled grid of cases. */
export function ConsultingExamples({ content }: { content: Content }) {
  const L = content.text.consultingLabels;
  return (
    <ExamplesGrid
      items={content.extras.consultingExamples}
      labels={{
        label: L.examplesLabel,
        title: L.examplesTitle,
        lede: L.examplesLede,
        problem: L.examplesProblem,
        improvement: L.examplesImprovement,
        roles: L.examplesRoles,
        measure: L.examplesMeasure,
        discuss: L.examplesDiscuss,
        all: L.examplesAll,
        filter: L.examplesFilter,
        open: L.examplesOpen,
      }}
    />
  );
}
