import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";

// Bento layout on a 4-column grid. Spans add up to full rows: 2+1+1, 1+1+2, 1+2+1, 2+1+1, 4.
const spans = ["md:col-span-2", "", "", "", "", "md:col-span-2", "", "md:col-span-2", "", "md:col-span-2", "", "", "md:col-span-4"];

/** Problem-to-offer finder as a hairline bento grid: sharp edges, no fills until hover. */
export function ConsultingMatcher({ content }: { content: Content }) {
  const m = content.extras.consultingMatcher;
  return (
    <section id="which-solution" aria-labelledby="which-solution-title" className="scroll-mt-24 bg-white py-16 text-navy md:py-24">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />Find your starting point</p>
            <h2 id="which-solution-title" className="mt-6 text-[clamp(2.5rem,1rem+5vw,5.5rem)] leading-[0.95] font-normal tracking-[-0.045em] text-balance">{m.title}</h2>
          </div>
          <p className="max-w-[24rem] self-end text-[1.0625rem] leading-relaxed text-navy/80 lg:col-span-4 lg:col-start-9">Pick the line that sounds like your business. It opens the enquiry with that offer selected.</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-px border-y border-navy bg-line sm:grid-cols-2 md:mt-16 md:grid-cols-4">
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
                    <span><span className="text-navy/50 tabular-nums group-hover:text-white/60">{String(i + 1).padStart(2, "0")}</span><span className="mx-3 text-navy/30 group-hover:text-white/40">/</span>{row.group}</span>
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
    </section>
  );
}
