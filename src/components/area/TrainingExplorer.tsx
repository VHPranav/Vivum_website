"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Content } from "@/content";
import { useLenis } from "@/components/SmoothScroll";
import { Arrow } from "@/components/ui/Kit";

type Course = Content["extras"]["consultingTraining"]["courses"][number];
export type TrainingLabels = {
  problem: string;
  solution: string;
  result: string;
  format: string;
  recognise: string;
  get: string;
  how: string;
  bestWhen: string;
  enquire: string;
  next: string;
  choose: string;
  terms: string;
};

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");
const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";

/**
 * Seven trainings as a ruled grid of cells (the site's hairline style). Choosing a cell inverts it
 * and opens the course underneath: problem, solution and result side by side, the four steps,
 * what you will recognise and what you get.
 */
export function TrainingExplorer({ courses, labels, terms }: { courses: readonly Course[]; labels: TrainingLabels; terms: readonly string[] }) {
  const [i, setI] = useState(0);
  const detail = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const c = courses[i];

  const choose = (k: number) => {
    setI(k);
    requestAnimationFrame(() => {
      const el = detail.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.55 || top < 0) {
        const target = top + window.scrollY - 96;
        if (lenis) lenis.scrollTo(target, { duration: 1.1 });
        else window.scrollTo({ top: target, behavior: "smooth" });
      }
    });
  };

  return (
    <div className="mt-12 md:mt-16">
      <ul aria-label={labels.choose} className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((x, k) => {
          const on = k === i;
          return (
            <li key={x.name} className="bg-white">
              <button
                type="button"
                aria-expanded={on}
                aria-controls="training-detail"
                onClick={() => choose(k)}
                className={`group flex h-full min-h-[10rem] w-full flex-col sm:min-h-[13rem] justify-between p-5 text-left transition-colors duration-500 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy md:p-6 ${on ? "bg-navy text-white" : "hover:bg-mist"}`}
              >
                <span className={`block ${cap} ${on ? "text-white/70" : "text-navy/55"}`}>{pad(k + 1)} / {x.duration}</span>
                <span className="mt-8 block text-[clamp(1.35rem,1rem+0.75vw,1.75rem)] leading-[1.1] font-normal tracking-[-0.03em]">{x.name}</span>
                <span aria-hidden className={`mt-6 flex size-6 items-center justify-center border text-base leading-none transition-transform duration-500 ${on ? "rotate-45 border-white/50" : "border-navy/30 group-hover:border-navy"}`}>+</span>
              </button>
            </li>
          );
        })}
        <li className="bg-white p-5 md:p-6">
          <p className={`${cap} text-navy/55`}>{labels.terms}</p>
          <ul className="mt-4 border-t border-navy text-[0.8125rem] leading-snug">
            {terms.map((line) => <li key={line} className="border-b border-line py-2.5">{line}</li>)}
          </ul>
        </li>
      </ul>

      <div id="training-detail" ref={detail} aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease }}
            className="border border-t-0 border-line"
          >
            <div className="grid gap-6 border-b border-line p-6 md:p-10 lg:grid-cols-12 lg:gap-10">
              <h3 className="text-[clamp(1.6rem,1rem+2vw,3rem)] leading-[1.05] font-normal tracking-[-0.04em] text-navy lg:col-span-8">{c.headline}</h3>
              <p className="self-end text-[0.8125rem] leading-relaxed text-navy/70 lg:col-span-4">
                <span className={`${cap} block text-navy/55`}>{labels.format}</span>
                {c.format}
              </p>
            </div>

            <dl className="grid gap-px bg-line md:grid-cols-3">
              {([[labels.problem, c.problem, false], [labels.solution, c.solution, false], [labels.result, c.result, true]] as const).map(([k, v, hot]) => (
                <div key={k} className={`p-6 md:p-8 ${hot ? "bg-navy text-white" : "bg-white"}`}>
                  <dt className={`${cap} ${hot ? "text-white/70" : "text-navy/55"}`}>{k}</dt>
                  <dd className={`mt-3 text-[1.0625rem] leading-relaxed ${hot ? "text-white" : "text-navy/85"}`}>{v}</dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-line p-6 md:p-10">
              <h4 className={`${cap} text-navy/55`}>{labels.how}</h4>
              <ol className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {c.steps.map(([step, body], n) => (
                  <li key={step} className="bg-white p-5">
                    <span className="text-[0.675rem] font-medium text-navy/50 tabular-nums">{pad(n + 1)}</span>
                    <p className="mt-3 text-lg font-medium tracking-[-0.01em] text-navy">{step}</p>
                    <p className="mt-1.5 text-[0.875rem] leading-snug text-navy/75">{body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid gap-10 border-t border-line p-6 md:p-10 lg:grid-cols-2 lg:gap-16">
              {([[labels.recognise, c.recognise], [labels.get, c.get]] as const).map(([k, list]) => (
                <div key={k}>
                  <h4 className={`${cap} text-navy/55`}>{k}</h4>
                  <ul className="mt-3 border-t border-navy">
                    {list.map((x) => <li key={x} className="border-b border-line py-2.5 text-[0.9375rem] leading-snug text-navy/90">{x}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-line p-6 md:p-10">
              <p className="max-w-xl text-[0.875rem] leading-relaxed text-navy/80"><strong className="font-medium text-navy">{labels.bestWhen}</strong> {c.bestWhen} {c.otherwise}</p>
              <div className="flex flex-wrap items-center gap-6">
                <button type="button" onClick={() => choose((i + 1) % courses.length)} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-navy">
                  <span className="link-u">{labels.next}</span>
                  <Arrow className="h-3 w-4" />
                </button>
                <a href={`?interest=${c.interest}#enquiry`} className="inline-flex min-h-12 items-center bg-navy px-7 text-[0.825rem] font-medium text-white transition-colors hover:bg-navy-deep">{labels.enquire}</a>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
