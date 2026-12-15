import type { Content } from "@/content";
import { SplitLines } from "@/components/motion/Text";
import { TrainingExplorer } from "./TrainingExplorer";

/** Seven trainings as a ruled grid that opens each course in place. Content from the Problems We Solve document. */
export function ConsultingTraining({ content }: { content: Content }) {
  const t = content.extras.consultingTraining;
  const L = content.text.consultingLabels;
  return (
    <section id="training" aria-labelledby="training-title" className="scroll-mt-24 px-5 py-16 text-navy md:px-[2.4vw] md:py-[6vw]">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6">
          <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />{t.label}</p>
          <SplitLines as="h2" id="training-title" className="mt-6 text-[clamp(2.5rem,1rem+5vw,5.5rem)] leading-[0.95] font-normal tracking-[-0.045em]">{t.title}</SplitLines>
        </div>
        <div className="self-end lg:col-span-5 lg:col-start-8">
          <p className="text-[1.0625rem] leading-relaxed text-navy/80">{t.intro}</p>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-navy/65">{t.termsNote}</p>
        </div>
      </div>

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
    </section>
  );
}
