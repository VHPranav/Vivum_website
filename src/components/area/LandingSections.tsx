import type { LandingContent } from "@/content/en/landing";
import type { Content } from "@/content";
import { Frame, FrameHead } from "@/components/home/Frame";

const line = "border-[#e8e6e3]";
const cols: Record<number, string> = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-6" };

export function LandingSections({ content, workforce, text: t }: { content: LandingContent; workforce: boolean; text: Content["text"]["landing"] }) {
  return (
    <>
      <Frame id={workforce ? "recruitment-process" : undefined} labelledBy="process-title" innerClassName="text-[#111]">
        <FrameHead id="process-title" title={workforce ? t.workforceProcessTitle : t.processTitle} body={t.howLabel} />
        <ol className={`grid border-t md:grid-cols-2 ${cols[content.process.length] ?? "lg:grid-cols-4"} ${line}`}>
          {content.process.map((step, i) => (
            <li key={step.title} className={`px-5 py-8 md:px-6 md:py-10 ${line} border-b md:border-l lg:border-b-0 md:max-lg:nth-[2n]:border-r md:max-lg:last:border-r md:max-lg:last:odd:col-span-2 lg:last:border-r`}>
              <span aria-hidden className="text-sm text-[#666]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-xl leading-tight font-medium">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#666]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Frame>
      <Frame labelledBy="responsibilities-title" innerClassName="text-[#111]">
        <div className="px-5 py-12 text-center md:px-8 md:py-16">
          <h2 id="responsibilities-title" className="heading-hero text-[#111]">{t.rolesTitle}</h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-[0.9375rem] leading-relaxed">{t.rolesLabel}</p>
        </div>
        <div className={`grid border-t ${content.responsibilities.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"} ${line}`}>
          {content.responsibilities.map((item) => (
            <div key={item.title} className={`px-5 py-8 text-center md:border-l md:px-6 md:py-10 md:last:border-r ${line} max-md:border-b`}>
              <h3 className="text-xl leading-tight font-medium">{item.title}</h3>
              <p className="mx-auto mt-3 max-w-[34ch] text-sm leading-relaxed text-[#666]">{item.body}</p>
            </div>
          ))}
        </div>
      </Frame>
      <Frame labelledBy="faq-title" innerClassName="text-[#111]">
        <FrameHead id="faq-title" title={t.faqTitle} body={t.faqLabel} />
        <div className={`border-t ${line}`}>
          {content.faq.map((item) => (
            <details key={item.q} className={`group border-b px-5 md:px-8 ${line}`}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-6 text-lg leading-snug [&::-webkit-details-marker]:hidden">
                {item.q}<span aria-hidden className="shrink-0 text-2xl font-light transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[60ch] pb-6 text-[0.9375rem] leading-relaxed text-[#666]">{item.a}</p>
            </details>
          ))}
        </div>
      </Frame>
    </>
  );
}
