"use client";

import { useState } from "react";
import Link from "next/link";
import { Arrow } from "@/components/ui/Kit";
import { Inline } from "./Inline";

export type ServiceItem = { n: number; title: string; paras: string[]; bullets: string[] };
const pad = (n: number) => String(n).padStart(2, "0");
const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";

/**
 * Numbered services as a ruled grid. Choosing one inverts its cell and opens the full description
 * underneath, with the bullet points as a ticked list.
 */
export function ServiceExplorer({ items, labels }: { items: ServiceItem[]; labels: { services: string; enquire: string; next: string } }) {
  const [i, setI] = useState(0);
  const cur = items[i];
  const wide = items.length >= 3;
  const lgFill = wide ? (3 - (items.length % 3)) % 3 : 0;
  const smFill = (2 - (items.length % 2)) % 2;
  return (
    <div>
      <ul className={`grid gap-px border border-line bg-line sm:grid-cols-2 ${wide ? "lg:grid-cols-3" : ""}`}>
        {items.map((it, k) => {
          const on = k === i;
          return (
            <li key={it.n} className="bg-white">
              <button
                type="button"
                aria-expanded={on}
                aria-controls="service-detail"
                onClick={() => setI(k)}
                className={`flex h-full min-h-[11rem] w-full flex-col justify-between gap-6 p-5 text-left transition-colors md:p-7 ${on ? "bg-navy text-white" : "text-navy hover:bg-mist"}`}
              >
                <span>
                  <span className={`block ${cap} ${on ? "text-white/70" : "text-navy/50"}`}>{pad(it.n)}</span>
                  <span className="mt-5 block text-[clamp(1.25rem,1rem+0.8vw,1.75rem)] leading-tight tracking-[-0.02em]">{it.title}</span>
                </span>
                <span aria-hidden className={`grid h-7 w-7 place-items-center border text-base leading-none transition-transform ${on ? "rotate-45 border-white/50" : "border-navy/30"}`}>+</span>
              </button>
            </li>
          );
        })}
        {Array.from({ length: smFill }, (_, k) => <li key={`s${k}`} aria-hidden className={`hidden bg-white sm:block ${wide ? "lg:hidden" : ""}`} />)}
        {Array.from({ length: lgFill }, (_, k) => <li key={`l${k}`} aria-hidden className="hidden bg-white lg:block" />)}
      </ul>

      <article key={cur.n} id="service-detail" aria-live="polite" className="fade-rise mt-px border border-t-0 border-line bg-white p-6 text-navy md:p-10 lg:grid lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <p className={`${cap} text-navy/50`}>{pad(cur.n)} / {labels.services}</p>
          <h3 className="mt-4 text-[clamp(1.75rem,1rem+2.4vw,3.25rem)] leading-[1.02] font-normal tracking-[-0.035em]">{cur.title}</h3>
        </div>
        <div className="mt-8 lg:col-span-7 lg:mt-0">
          {cur.paras.map((p, k) => <p key={k} className="max-w-2xl text-[1.0625rem] leading-relaxed text-navy/80 [&:not(:first-child)]:mt-4"><Inline text={p} /></p>)}
          {cur.bullets.length > 0 && (
            <ul className="mt-6 border-t border-line">
              {cur.bullets.map((b, k) => (
                <li key={k} className="flex gap-4 border-b border-line py-3.5 text-[0.9375rem] leading-relaxed text-navy/85">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-green-deep" />
                  <span><Inline text={b} /></span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {items.length > 1 && (
              <button type="button" onClick={() => setI((i + 1) % items.length)} className="group inline-flex items-center gap-2 text-[0.8125rem] font-medium">
                {labels.next} <Arrow className="h-3 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            )}
            <Link href="#enquiry" className="inline-flex min-h-12 items-center bg-navy px-6 text-[0.8125rem] font-medium text-white transition-colors hover:bg-navy-ink">{labels.enquire}</Link>
          </div>
        </div>
      </article>
    </div>
  );
}
