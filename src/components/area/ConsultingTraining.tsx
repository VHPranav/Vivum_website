import type { Content } from "@/content";
import { Frame, FrameHead } from "@/components/home/Frame";
import { TrainingExplorer } from "./TrainingExplorer";

/** Seven trainings as a ruled grid that opens each course in place. Content from the Problems We Solve document. */
export function ConsultingTraining({ content }: { content: Content }) {
  const t = content.extras.consultingTraining;
  const L = content.text.consultingLabels;
  return (
    <Frame id="training" labelledBy="training-title" innerClassName="text-[#111]">
      <FrameHead id="training-title" title={t.title} body={<>{t.intro}<span className="mt-3 block text-[0.75rem] text-[#666]">{t.termsNote}</span></>} />
      <div className="px-5 pb-12 md:px-8 md:pb-16">
        <TrainingExplorer
        courses={t.courses}
        terms={t.terms}
        labels={{
          problem: L.trainingProblem,
          solution: L.trainingSolution,
          result: L.trainingResult,
          format: L.trainingFormat,
          recognise: L.trainingRecognise,
          get: L.trainingGet,
          how: L.trainingHow,
          bestWhen: L.trainingBestWhen,
          enquire: L.trainingEnquire,
          next: L.trainingNext,
          choose: L.trainingChoose,
          terms: L.trainingTerms,
        }}
      />
      </div>
    </Frame>
  );
}
