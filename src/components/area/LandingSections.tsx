import type { LandingContent } from "@/content/en/landing";
import type { Content } from "@/content";

export function LandingSections({ content, workforce, text: t }: { content: LandingContent; workforce: boolean; text: Content["text"]["landing"] }) {
  return (
    <>
      <section id={workforce ? "recruitment-process" : undefined} aria-labelledby="process-title" className="scroll-mt-24 bg-white py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label">{t.howLabel}</p>
            <h2 id="process-title" className="heading-section mt-4 text-navy">{workforce ? t.workforceProcessTitle : t.processTitle}</h2>
            <p className="mt-5 leading-relaxed text-navy/70">{content.audience}</p>
          </div>
          <ol className="border-t border-navy/15 lg:col-span-7 lg:col-start-6">
            {content.process.map((step, i) => (
              <li key={step.title} className="flex gap-4 border-b border-navy/15 py-6 md:gap-6">
                <span aria-hidden className="pt-1 text-sm text-navy">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h3 className="text-xl leading-tight text-navy md:text-2xl">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-navy/70">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section aria-labelledby="responsibilities-title" className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="label">{t.rolesLabel}</p>
            <h2 id="responsibilities-title" className="heading-section mt-4 text-navy">{t.rolesTitle}</h2>
          </div>
          <div className="lg:col-span-8">
            <div className={`grid gap-8 ${content.responsibilities.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
              {content.responsibilities.map((item, index) => (
                <div key={item.title} className="min-w-0 border-t border-navy/20 pt-5 md:pt-6">
                  <span aria-hidden className="text-xs tabular-nums text-navy/40">0{index + 1}</span>
                  <h3 className="mt-5 text-2xl leading-tight tracking-[-0.025em] text-navy">{item.title}</h3>
                  <p className="mt-4 max-w-[34ch] text-base leading-relaxed text-navy/70">{item.body}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
      <section aria-labelledby="faq-title" className="bg-[#f1f0ec] py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label">{t.faqLabel}</p>
            <h2 id="faq-title" className="heading-section mt-4 text-navy">{t.faqTitle}</h2>
          </div>
          <div className="border-t border-navy/15 lg:col-span-7 lg:col-start-6">
            {content.faq.map((item) => (
              <details key={item.q} className="group border-b border-navy/15">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-6 text-lg leading-snug text-navy [&::-webkit-details-marker]:hidden">
                  {item.q}<span aria-hidden className="shrink-0 text-2xl font-light group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 leading-relaxed text-navy/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
