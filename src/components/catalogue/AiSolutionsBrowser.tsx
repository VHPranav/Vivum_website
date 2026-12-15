"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Content } from "@/content";

type Labels = Content["text"]["catalogue"];
type Solution = Content["aiSolutions"]["solutions"][number];

/**
 * AI solutions catalogue: filter by area, search by name or description. The list and the areas
 * come from the CMS, so editors can add solutions or whole areas without a code change.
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
  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return solutions.filter((s) => (!area || s.area === area) && (!term || `${s.code} ${s.name} ${s.what} ${s.benefits}`.toLowerCase().includes(term)));
  }, [solutions, area, q]);
  const filtered = area !== "" || q !== "";

  return (
    <section aria-labelledby="ai-list" className="container-page py-14 md:py-20">
      <h2 id="ai-list" className="sr-only">{labels.aiSolutions}</h2>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div role="group" aria-label={labels.areaFilter} className="flex flex-wrap gap-2">
          {[{ code: "", name: labels.allAreas }, ...areas].map((a) => (
            <button key={a.code} type="button" aria-pressed={area === a.code} onClick={() => setArea(a.code)} className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${area === a.code ? "border-navy bg-navy text-white" : "border-line text-ink hover:border-navy"}`}>
              {a.code ? `${a.code} · ` : ""}{a.name}
            </button>
          ))}
        </div>
        <label className="block md:w-80">
          <span className="text-xs text-muted">{labels.searchLabel}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={labels.searchPlaceholder} className="mt-1 min-h-11 w-full rounded-full border border-line bg-white px-4 text-sm text-navy focus:border-navy focus:outline-none" />
        </label>
      </div>
      <p role="status" aria-live="polite" className="mt-5 text-sm text-muted">
        {labels.results.replace("{n}", String(shown.length)).replace("{total}", String(solutions.length))}
        {filtered && <button type="button" onClick={() => { setArea(""); setQ(""); }} className="link-u ml-3 text-navy">{labels.clear}</button>}
      </p>
      {shown.length === 0 && <p className="py-12 text-base text-muted">{labels.noResults}</p>}
      {groups.map((g) => {
        const items = shown.filter((s) => s.group === g.id);
        if (!items.length) return null;
        return (
          <div key={g.id} className="mt-12">
            <h3 className="text-xl font-medium text-navy">{g.title}</h3>
            {g.lead && <p className="mt-2 max-w-3xl text-sm text-muted">{g.lead}</p>}
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {items.map((s) => (
                <li key={s.code} id={s.code.toLowerCase()} className="flex scroll-mt-28 flex-col rounded-xl border border-line p-6">
                  <p className="text-xs font-medium tracking-wide text-green-deep">{s.code}</p>
                  <h4 className="mt-1 text-lg font-medium text-navy">{s.name}</h4>
                  <p className="mt-3 text-sm leading-relaxed text-ink/85"><span className="font-medium text-navy">{labels.whatItDoes}: </span>{s.what}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85"><span className="font-medium text-navy">{labels.benefits}: </span>{s.benefits}</p>
                  <Link href={`${enquiryHref}${enquiryHref.includes("?") ? "&" : "?"}solution=${encodeURIComponent(s.code)}#enquiry`} className="link-u mt-5 self-start text-sm font-medium text-navy" aria-label={`${labels.enquireSolution} ${s.name}`}>
                    {labels.enquireSolution} {s.code}
                  </Link>
                </li>
              ))}
            </ul>
            {g.note && !filtered && <p className="mt-4 max-w-3xl border-l-2 border-green-deep pl-4 text-sm text-muted">{g.note}</p>}
          </div>
        );
      })}
    </section>
  );
}
