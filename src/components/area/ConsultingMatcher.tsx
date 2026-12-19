import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { Frame, FrameHead } from "@/components/home/Frame";

// Bento layout on a 4-column grid. Spans add up to full rows: 2+1+1, 1+1+2, 1+2+1, 2+1+1, 4.
const spans = ["md:col-span-2", "", "", "", "", "md:col-span-2", "", "md:col-span-2", "", "md:col-span-2", "", "", "md:col-span-4"];

/** Problem-to-offer finder as a hairline bento grid: sharp edges, no fills until hover. */
export function ConsultingMatcher({ content }: { content: Content }) {
  const m = content.extras.consultingMatcher;
  const L = content.text.consultingLabels;
  return (
    <Frame id="which-solution" labelledBy="which-solution-title" innerClassName="text-[#111]">
      <FrameHead id="which-solution-title" title={m.title} body={L.matcherLede} />
      <div className="px-5 pb-12 md:px-8 md:pb-16">
        <ul className="grid grid-cols-1 gap-px border border-[#e8e6e3] bg-[#e8e6e3] sm:grid-cols-2 md:grid-cols-4">
          {m.rows.map((row, i) => {
            const wide = spans[i].includes("col-span-2") || spans[i].includes("col-span-4");
            return (
              <li key={row.problem} className={`bg-white ${spans[i]}`}>
                <a
                  href={`?interest=${row.interest}#enquiry`}
                  aria-label={`${row.problem}. ${row.offer}: enquire`}
                  className="group flex h-full min-h-[12rem] flex-col gap-8 p-6 transition-colors hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy md:min-h-[14rem] md:p-8"
                >
                  <span className="flex items-center justify-between text-[0.675rem] font-medium tracking-[0.02em] uppercase">
                    <span>{row.group}</span>
                  </span>
                  <span className={`block max-w-[28ch] flex-1 leading-[1.08] font-normal tracking-[-0.025em] ${wide ? "text-[clamp(1.5rem,1rem+1.4vw,2.25rem)]" : "text-[1.25rem] md:text-[1.375rem]"}`}>{row.problem}</span>
                  <span className="flex items-end justify-between gap-4 border-t border-line pt-4 text-[0.875rem] leading-snug font-medium group-hover:border-white/25">
                    {row.offer}
                    <Arrow className="h-4 w-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </Frame>
  );
}
