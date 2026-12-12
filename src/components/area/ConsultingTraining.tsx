import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";

const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";

/** Seven trainings as hairline-ruled, collapsed rows. Content from the Problems We Solve document. */
export function ConsultingTraining({ content }: { content: Content }) {
  const t = content.extras.consultingTraining;
  const L = content.text.consultingLabels;
  return (
    <section id="training" aria-labelledby="training-title" className="scroll-mt-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6">
          <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />{t.label}</p>
          <h3 id="training-title" className="mt-6 text-[clamp(2.5rem,1rem+5vw,5.5rem)] leading-[0.95] font-normal tracking-[-0.045em]">{t.title}</h3>
        </div>
        <div className="self-end lg:col-span-5 lg:col-start-8">
          <p className="text-[1.0625rem] leading-relaxed text-navy/80">{t.intro}</p>
          <ul className="mt-4 border-t border-navy text-[0.8125rem] leading-snug">
            {t.terms.map((line) => <li key={line} className="border-b border-line py-2.5">{line}</li>)}
          </ul>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-navy/65">{t.termsNote}</p>
        </div>
      </div>

      <ol className="mt-12 border-t border-navy md:mt-16">
        {t.courses.map((c, i) => (
          <li key={c.name} className="border-b border-line">
            <details className="group">
              <summary className="grid min-h-20 cursor-pointer list-none grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-6 transition-colors hover:text-azure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:grid-cols-[3rem_minmax(0,1fr)_14rem_auto] md:gap-x-10 [&::-webkit-details-marker]:hidden">
                <span className="text-[0.675rem] font-medium text-navy/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[1.375rem] leading-tight font-normal tracking-[-0.02em] md:text-[1.75rem]">{c.name}</span>
                <span className={`${cap} col-start-2 row-start-2 mt-2 md:col-start-3 md:row-start-1 md:mt-0`}>{c.duration}</span>
                <span aria-hidden="true" className="col-start-3 row-start-1 flex size-6 items-center justify-center self-center border border-navy/30 text-base leading-none motion-safe:transition-transform group-open:rotate-45 md:col-start-4">+</span>
              </summary>
              <div className="grid gap-10 pb-12 md:grid-cols-[3rem_minmax(0,1fr)] md:gap-x-10 lg:grid-cols-12">
                <div className="hidden md:block lg:col-span-1" aria-hidden />
                <div className="lg:col-span-5">
                  <p className="max-w-[30rem] text-[1.25rem] leading-[1.25] font-medium tracking-[-0.015em]">{c.headline}</p>
                  <dl className="mt-8 border-t border-navy">
                    {([[L.trainingProblem, c.problem], [L.trainingSolution, c.solution], [L.trainingResult, c.result]] as const).map(([k, v]) => (
                      <div key={k} className="grid gap-1.5 border-b border-line py-4 md:grid-cols-[7.5rem_minmax(0,1fr)] md:gap-6">
                        <dt className={cap}>{k}</dt>
                        <dd className="text-[0.875rem] leading-relaxed text-navy/85">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 text-[0.8125rem] leading-relaxed"><span className={cap}>{L.trainingFormat}</span><br />{c.format}</p>
                  <a href={`?interest=${c.interest}#enquiry`} className="link-u group mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-medium">
                    Enquire about this training <Arrow className="h-4 w-4 shrink-0" />
                  </a>
                </div>
                <div className="lg:col-span-6">
                  <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                    <div>
                      <h4 className={cap}>{L.trainingRecognise}</h4>
                      <ul className="mt-3 border-t border-navy">
                        {c.recognise.map((x) => <li key={x} className="border-b border-line py-2.5 text-[0.875rem] leading-snug">{x}</li>)}
                      </ul>
                    </div>
                    <div>
                      <h4 className={cap}>{L.trainingGet}</h4>
                      <ul className="mt-3 border-t border-navy">
                        {c.get.map((x) => <li key={x} className="border-b border-line py-2.5 text-[0.875rem] leading-snug">{x}</li>)}
                      </ul>
                    </div>
                  </div>
                  <h4 className={`${cap} mt-8`}>{L.trainingHow}</h4>
                  <ol className="mt-3 border-t border-navy">
                    {c.steps.map(([step, body], k) => (
                      <li key={step} className="grid grid-cols-[2rem_6.5rem_minmax(0,1fr)] items-baseline border-b border-line py-2.5 text-[0.875rem] leading-snug">
                        <span className="text-navy/50 tabular-nums">{String(k + 1).padStart(2, "0")}</span>
                        <span className="font-bold">{step}</span>
                        <span>{body}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 text-[0.8125rem] leading-relaxed text-navy/75"><strong className="font-medium text-navy">{L.trainingBestWhen}</strong> {c.bestWhen} {c.otherwise}</p>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
