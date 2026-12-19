"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { Frame } from "@/components/home/Frame";

type Labels = Content["text"]["catalogue"];
type Solution = Content["aiSolutions"]["solutions"][number];
const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";

/**
 * AI solutions catalogue as ruled grids per group: filter by area, search by name or description,
 * open a solution to read what it does and its benefits. Lists and areas come from the CMS.
 */
export function AiSolutionsBrowser({ solutions, areas, groups, labels, enquiryHref }: {
  solutions: Solution[];
  areas: Content["aiSolutions"]["areas"];
  groups: Content["aiSolutions"]["groups"];
  labels: Labels;
  enquiryHref: string;
}) {
  const [area, setArea] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return solutions.filter((s) => (!area || s.area === area) && (!term || `${s.code} ${s.name} ${s.what} ${s.benefits}`.toLowerCase().includes(term)));
  }, [solutions, area, q]);
  const filtered = area !== "" || q !== "";

  return (
    <Frame labelledBy="ai-list" innerClassName="px-5 py-12 text-navy md:px-8 md:py-16">
      <h2 id="ai-list" className="sr-only">{labels.aiSolutions}</h2>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label={labels.areaFilter} className="flex flex-wrap gap-2">
          {[{ code: "", name: labels.allAreas }, ...areas].map((a) => {
            const on = area === a.code;
            const count = a.code ? solutions.filter((s) => s.area === a.code).length : solutions.length;
            return (
              <button key={a.code} type="button" aria-pressed={on} onClick={() => { setArea(a.code); setOpen(null); }} className={`min-h-11 rounded-full border px-4 text-[0.8125rem] transition-colors ${on ? "border-black bg-black text-white" : "border-line bg-white text-ink/75 hover:border-navy/40 hover:text-navy"}`}>
                {a.code ? `${a.code} · ` : ""}{a.name} <span className={on ? "text-white/70" : "text-navy/45"}>{count}</span>
              </button>
            );
          })}
        </div>
        <label className="block lg:w-96">
          <span className={`${cap} text-navy/50`}>{labels.searchLabel}</span>
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpen(null); }} placeholder={labels.searchPlaceholder} className="mt-2 min-h-12 w-full border border-line bg-white px-4 text-sm text-navy focus:border-navy focus:outline-none" />
        </label>
      </div>
      <p role="status" aria-live="polite" className="mt-6 text-sm text-navy/60">
        {labels.results.replace("{n}", String(shown.length)).replace("{total}", String(solutions.length))}
        {filtered && <button type="button" onClick={() => { setArea(""); setQ(""); setOpen(null); }} className="link-u ml-3 text-navy">{labels.clear}</button>}
      </p>
      {shown.length === 0 && <p className="py-12 text-base text-navy/60">{labels.noResults}</p>}

      {groups.map((g) => {
        const items = shown.filter((s) => s.group === g.id);
        if (!items.length) return null;
        return (
          <div key={g.id} className="mt-12 md:mt-16">
            <div className="grid gap-4 border-t border-navy pt-6 lg:grid-cols-12 lg:gap-x-10">
              <div className="lg:col-span-5">
                <p className={`${cap} text-navy/50`}>{items.length}</p>
                <h3 className="mt-3 text-[clamp(1.5rem,1rem+1.6vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">{g.title}</h3>
              </div>
              {g.lead && <p className="max-w-xl text-[0.9375rem] leading-relaxed text-navy/70 lg:col-span-6 lg:col-start-7">{g.lead}</p>}
            </div>
            <ul className="mt-8 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
              {items.map((s) => {
                const on = open === s.code;
                return (
                  <li key={s.code} id={s.code.toLowerCase()} className={`scroll-mt-28 bg-white ${on ? "md:col-span-2 lg:col-span-3" : ""}`}>
                    {on ? (
                      <article className="bg-navy p-6 text-white md:p-10">
                        <button type="button" aria-expanded onClick={() => setOpen(null)} aria-label={`${labels.openSolution}: ${s.name}`} className="flex w-full items-start justify-between gap-6 text-left">
                          <span>
                            <span className={`block ${cap} text-white/70`}>{s.code}</span>
                            <span className="mt-4 block text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] leading-[1.05] tracking-[-0.03em]">{s.name}</span>
                          </span>
                          <span aria-hidden className="grid h-8 w-8 shrink-0 rotate-45 place-items-center border border-white/50 text-lg leading-none">+</span>
                        </button>
                        <dl className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-10">
                          <div><dt className={`${cap} text-white/70`}>{labels.whatItDoes}</dt><dd className="mt-3 text-[1.0625rem] leading-relaxed">{s.what}</dd></div>
                          <div><dt className={`${cap} text-white/70`}>{labels.benefits}</dt><dd className="mt-3 text-[1.0625rem] leading-relaxed">{s.benefits}</dd></div>
                        </dl>
                        <Link href={`${enquiryHref}${enquiryHref.includes("?") ? "&" : "?"}solution=${encodeURIComponent(s.code)}#enquiry`} className="mt-8 inline-flex min-h-12 items-center gap-3 bg-white px-6 text-[0.8125rem] font-medium text-navy transition-colors hover:bg-cream" aria-label={`${labels.enquireSolution} ${s.name}`}>
                          {labels.enquireSolution} {s.code} <Arrow className="h-3 w-4" />
                        </Link>
                      </article>
                    ) : (
                      <button type="button" aria-expanded={false} onClick={() => setOpen(s.code)} aria-label={`${labels.openSolution}: ${s.name}`} className="flex h-full min-h-[14rem] w-full flex-col justify-between gap-6 p-5 text-left transition-colors hover:bg-neutral-50 md:p-7">
                        <span>
                          <span className={`block ${cap} text-green-deep`}>{s.code}</span>
                          <span className="mt-4 block text-[1.375rem] leading-tight tracking-[-0.02em]">{s.name}</span>
                          <span className="mt-3 line-clamp-3 block text-[0.875rem] leading-relaxed text-navy/70">{s.what}</span>
                        </span>
                        <span aria-hidden className="grid h-7 w-7 place-items-center border border-navy/30 text-base leading-none">+</span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            {g.note && !filtered && groups.findIndex((x) => x.note === g.note) === groups.indexOf(g) && <p className="mt-4 max-w-3xl border-l-2 border-green-deep pl-4 text-sm text-navy/70">{g.note}</p>}
          </div>
        );
      })}
    </Frame>
  );
}
