"use client";

import { useMemo, useState } from "react";
import type { Content } from "@/content";
import { SplitLines } from "@/components/motion/Text";
import { Arrow } from "@/components/ui/Kit";

type Example = Content["extras"]["consultingExamples"][number];
export type ExamplesLabels = {
  label: string;
  title: string;
  lede: string;
  problem: string;
  improvement: string;
  roles: string;
  measure: string;
  discuss: string;
  all: string;
  filter: string;
  open: string;
};

const pad = (n: number) => String(n).padStart(2, "0");
const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";
const sectorOf = (x: Example) => x.context.split(" · ")[0];

/**
 * "In practice" as a ruled grid of cases that can be filtered by sector. Opening a case inverts it
 * and spreads it across the full row: problem, improvement, roles and what to measure side by side.
 */
export function ExamplesGrid({ items, labels }: { items: readonly Example[]; labels: ExamplesLabels }) {
  const [sector, setSector] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const sectors = useMemo(() => [...new Set(items.map(sectorOf))], [items]);
  const shown = items.filter((x) => !sector || sectorOf(x) === sector);

  const pick = (s: string) => {
    setSector(s);
    setOpen(null);
  };

  return (
    <section id="in-practice" aria-labelledby="in-practice-title" className="scroll-mt-24 px-5 py-16 text-navy md:px-[2.4vw] md:py-[6vw]">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6">
          <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />{labels.label}</p>
          <SplitLines as="h2" id="in-practice-title" className="mt-6 text-[clamp(2.5rem,1rem+5vw,5.5rem)] leading-[0.95] font-normal tracking-[-0.045em]">{labels.title}</SplitLines>
        </div>
        <p className="max-w-[26rem] self-end text-[1.0625rem] leading-relaxed text-navy/80 lg:col-span-4 lg:col-start-9">{labels.lede}</p>
      </div>

      <div role="group" aria-label={labels.filter} className="mt-12 flex flex-wrap gap-2 md:mt-16">
        {["", ...sectors].map((s) => {
          const on = sector === s;
          const count = s ? items.filter((x) => sectorOf(x) === s).length : items.length;
          return (
            <button
              key={s || "all"}
              type="button"
              aria-pressed={on}
              onClick={() => pick(s)}
              className={`rounded-full border px-4 py-2.5 text-[0.8125rem] transition-colors ${on ? "border-navy bg-navy text-white" : "border-line bg-white text-ink/75 hover:border-navy/40 hover:text-navy"}`}
            >
              {s || labels.all} <span className={on ? "text-white/70" : "text-navy/45"}>{count}</span>
            </button>
          );
        })}
      </div>

      <ol key={sector} className="fade-rise mt-6 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {shown.map((x) => {
          const k = items.indexOf(x);
          const on = open === x.title;
          return (
            <li key={x.title} className={`bg-white ${on ? "md:col-span-2 lg:col-span-3" : ""}`}>
              {on ? (
                <article className="bg-navy p-6 text-white md:p-10">
                  <button type="button" aria-expanded onClick={() => setOpen(null)} aria-label={`${labels.open}: ${x.title}`} className="flex w-full items-start justify-between gap-6 text-left">
                    <span>
                      <span className={`block ${cap} text-white/70`}>{pad(k + 1)} / {x.context}</span>
                      <span className="mt-5 block max-w-3xl text-[clamp(1.6rem,1rem+2vw,3rem)] leading-[1.05] font-normal tracking-[-0.04em]">{x.title}</span>
                    </span>
                    <span aria-hidden className="flex size-6 shrink-0 rotate-45 items-center justify-center border border-white/50 text-base leading-none">+</span>
                  </button>
                  <dl className="mt-10 grid divide-y divide-white/20 border-t border-white/20 md:grid-cols-2 md:gap-px md:divide-y-0 md:bg-white/20 lg:grid-cols-4">
                    {([[labels.problem, x.problem], [labels.improvement, x.improvement], [labels.roles, x.delivery], [labels.measure, x.measures]] as const).map(([name, text]) => (
                      <div key={name} className="bg-navy py-5 md:px-5 md:odd:pl-0 lg:odd:pl-5 lg:first:pl-0">
                        <dt className={`${cap} text-white/70`}>{name}</dt>
                        <dd className="mt-3 text-[0.9375rem] leading-relaxed text-white/90">{text}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href={`?interest=${x.category}#enquiry`} className="group/cta mt-10 inline-flex min-h-12 items-center gap-3 bg-white px-7 text-[0.825rem] font-medium text-navy transition-colors hover:bg-cream">
                    {labels.discuss} <Arrow className="h-3 w-4 transition-transform group-hover/cta:translate-x-1" />
                  </a>
                </article>
              ) : (
                <button type="button" aria-expanded={false} onClick={() => setOpen(x.title)} aria-label={`${labels.open}: ${x.title}`} className="group flex h-full min-h-[13rem] w-full flex-col md:min-h-[18rem] p-5 text-left transition-colors duration-500 hover:bg-mist focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy md:p-6">
                  <span className={`block ${cap} text-navy/55`}>{pad(k + 1)} / {x.context}</span>
                  <span className="mt-8 block text-[clamp(1.35rem,1rem+0.75vw,1.75rem)] leading-[1.1] font-normal tracking-[-0.03em]">{x.title}</span>
                  <span className="mt-4 line-clamp-3 text-[0.875rem] leading-snug text-navy/70">{x.problem}</span>
                  <span aria-hidden className="mt-auto flex size-6 items-center justify-center self-start border border-navy/30 pt-0 text-base leading-none transition-colors group-hover:border-navy">+</span>
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
