import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";

const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";

export function ConsultingExamples({ content }: { content: Content }) {
  const consultingExamples = content.extras.consultingExamples;
  return (
    <section id="in-practice" aria-labelledby="in-practice-title" className="scroll-mt-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6">
          <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />Examples</p>
          <h3 id="in-practice-title" className="mt-6 text-[clamp(2.5rem,1rem+5vw,5.5rem)] leading-[0.95] font-normal tracking-[-0.045em]">In practice</h3>
        </div>
        <p className="max-w-[26rem] self-end text-[1.0625rem] leading-relaxed text-navy/80 lg:col-span-4 lg:col-start-9">Illustrative examples of what a VIVUM engagement could deliver and how to measure the result.</p>
      </div>
      <ol className="mt-12 border-t border-navy md:mt-16">
        {consultingExamples.map((example, index) => (
          <li key={example.title} className="border-b border-line">
            <details className="group">
              <summary className="grid min-h-20 cursor-pointer list-none grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-6 transition-colors hover:text-azure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:grid-cols-[3rem_14rem_minmax(0,1fr)_auto] md:gap-x-10 [&::-webkit-details-marker]:hidden">
                <span className="text-[0.675rem] font-medium text-navy/50 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span className={`${cap} col-start-2 row-start-1 md:col-start-2`}>{example.context}</span>
                <span className="col-span-2 col-start-2 row-start-2 mt-3 text-[1.375rem] leading-tight font-normal tracking-[-0.02em] md:col-span-1 md:col-start-3 md:row-start-1 md:mt-0 md:text-[1.75rem]">{example.title}</span>
                <span aria-hidden="true" className="col-start-3 row-start-1 flex size-6 items-center justify-center self-center border border-navy/30 text-base leading-none motion-safe:transition-transform group-open:rotate-45 md:col-start-4">+</span>
              </summary>
              <div className="grid gap-8 pb-10 md:grid-cols-[3rem_14rem_minmax(0,1fr)] md:gap-x-10">
                <div className="hidden md:col-span-2 md:block" aria-hidden />
                <div>
                  <dl className="border-t border-navy">
                    {[
                      ["Business problem", example.problem],
                      ["Proposed improvement", example.improvement],
                      ["VIVUM and partner roles", example.delivery],
                      ["What to measure", example.measures],
                    ].map(([k, v]) => (
                      <div key={k} className="grid gap-1.5 border-b border-line py-4 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-6">
                        <dt className={cap}>{k}</dt>
                        <dd className="text-[0.9375rem] leading-relaxed text-navy/85">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={`?interest=${example.category}#enquiry`} className="link-u group mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-medium">
                    Discuss your business needs <Arrow className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
