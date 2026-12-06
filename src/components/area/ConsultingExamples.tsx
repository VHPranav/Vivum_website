"use client";

import { useState } from "react";
import { consultingExamples } from "@/content/en/consulting-examples";
import { Arrow } from "@/components/ui/Kit";

export function ConsultingExamples() {
  const [expanded, setExpanded] = useState<boolean[]>([]);

  function toggleExample(index: number) {
    const paired = window.matchMedia("(min-width: 48rem)").matches;
    const companion = index % 2 === 0 ? index + 1 : index - 1;
    setExpanded((previous) => consultingExamples.map((_, position) => (
      position === index || (paired && position === companion)
        ? !previous[index]
        : Boolean(previous[position])
    )));
  }

  return (
    <section id="in-practice" aria-labelledby="in-practice-title" className="scroll-mt-24">
      <h3 id="in-practice-title" className="text-2xl font-medium tracking-tight sm:text-3xl">In practice</h3>
      <p className="mt-2 text-sm leading-relaxed">Illustrative examples of what a VIVUM engagement could deliver and how to measure the result.</p>
      <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
        {consultingExamples.map((example, index) => {
          const featured = index === 0 || index === 3 || index === 4;
          return (
            <details key={example.title} open={Boolean(expanded[index])} className={`group min-w-0 rounded-2xl border border-navy/15 transition-colors hover:border-navy/40 ${featured ? "bg-mist lg:col-span-2" : "bg-cream/55"}`}>
              <summary onClick={(event) => {
                event.preventDefault();
                toggleExample(index);
              }} className="flex min-h-28 cursor-pointer list-none items-start justify-between gap-4 rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:p-6 lg:min-h-36 [&::-webkit-details-marker]:hidden">
                <span className="flex min-h-full flex-col justify-between gap-3">
                  <span className="block text-xs font-medium">{example.context}</span>
                  <span className={`block max-w-[30ch] font-medium leading-tight tracking-tight ${featured ? "text-xl lg:text-2xl" : "text-lg lg:text-xl"}`}>{example.title}</span>
                </span>
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/20 bg-white/65 text-lg leading-none motion-safe:transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="border-t border-navy/15 p-5 text-sm leading-relaxed sm:p-6">
                <dl className="grid gap-3">
                  <div><dt className="font-semibold">Business problem</dt><dd>{example.problem}</dd></div>
                  <div><dt className="font-semibold">Proposed improvement</dt><dd>{example.improvement}</dd></div>
                  <div><dt className="font-semibold">VIVUM and technology partner roles</dt><dd>{example.delivery}</dd></div>
                  <div><dt className="font-semibold">What to measure</dt><dd>{example.measures}</dd></div>
                </dl>
                <a href={`?interest=${example.category}#enquiry`} className="link-u mt-4 inline-flex min-h-11 items-center gap-2 font-medium">
                  Discuss your business needs <Arrow className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
