"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Content } from "@/content";
import type { Partner } from "@/content/en/partners";
import { SplitLines } from "@/components/motion/Text";
import { PartnerPanel } from "./PartnerPanel";

const ease = [0.22, 1, 0.36, 1] as const;

/** Partners — after the Tresmares Capital Portfolio page: title, filters, tile grid, side panel. */
export function PartnersPage({ p, divisions, locale, emptyText, noMatchText }: { p: Content["partnersPage"]; divisions: Content["divisions"]; locale: Locale; emptyText: string; noMatchText: string }) {
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [active, setActive] = useState<{ partner: Partner; opener: HTMLButtonElement } | null>(null);
  const areaName = (id: string) => divisions.find((d) => d.id === id)?.name ?? id;
  const types = useMemo(() => [...new Set(p.items.map((i) => i.type))], [p.items]);
  const shown = p.items.filter((i) => (!area || i.area === area) && (!type || i.type === type));

  return (
    <>
      <section aria-labelledby="partners-title" className="bg-cream px-5 pt-[calc(4.5rem+5vw)] md:px-6 md:pt-[calc(4.5rem+3.5vw)]">
        {/* Heading, then intro, then filters: one clear reading order (16 Dec review). */}
        <h1 id="partners-title" className="text-center text-[clamp(2.5rem,1rem+4vw,5rem)] leading-[0.95] font-medium tracking-[-0.035em] text-ink">
          <SplitLines as="span" on="load" delay={0.1} className="block">
            {p.title.join(" ")}
          </SplitLines>
        </h1>
        <SplitLines as="p" on="load" delay={0.25} className="mx-auto mt-5 max-w-[34rem] text-center text-[1.125rem] leading-[1.35] font-medium text-ink/80">
          {p.lede}
        </SplitLines>

        {p.items.length > 0 && <div className="mt-10 pb-6">
          <p className="text-[0.675rem] text-ink/50">{p.filterLabel}</p>
          <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 md:w-1/2">
            <Select label={p.filters.area} value={area} onChange={setArea} all={p.all} options={divisions.map((d) => ({ v: d.id, l: d.name }))} />
            <Select label={p.filters.type} value={type} onChange={setType} all={p.all} options={types.map((t) => ({ v: t, l: t }))} />
          </div>
        </div>}
        {p.items.length === 0 && (
          <p className="py-12 text-base text-muted">{emptyText}</p>
        )}
        {p.items.length > 0 && shown.length === 0 && (
          <p role="status" className="py-12 text-base text-muted">{noMatchText}</p>
        )}
      </section>

      <section aria-label={p.title.join(" ")} className="bg-cream px-3 pb-16 md:pt-2">
        <ul className="grid grid-cols-1 gap-[5.7px] sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((item) => (
              <motion.li key={item.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={(event) => setActive({ partner: item, opener: event.currentTarget })}
                  className="group relative flex h-52 w-full cursor-pointer flex-col items-start justify-between rounded-[6px] bg-[#f7f7f7] p-7 text-left text-[#2b2b2b] transition-colors duration-[400ms] ease-[var(--ease-calm)] hover:bg-white motion-reduce:transition-none md:h-56 md:p-8"
                >
                  <span>
                    <span className="block text-[0.675rem] tracking-[0.02em] text-ink/50 uppercase">{areaName(item.area)}</span>
                    <span className="mt-3 block text-2xl leading-[1.15] font-medium tracking-[-0.02em]">{item.name}</span>
                    <span className="mt-1.5 block text-[0.9375rem] text-ink/70">{item.role}</span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[0.875rem] font-medium text-ink">
                    <span className="link-u">{p.moreInfo}</span>
                    <svg aria-hidden="true" viewBox="0 0 14 14" className="size-[13px] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.2">
                      <path d="M1 7h12m-4.5-4.5L13 7l-4.5 4.5" />
                    </svg>
                  </span>
                  {item.logo && (
                    <span aria-hidden="true" className="absolute right-8 bottom-7 block h-8 w-20 md:h-10 md:w-24">
                      <Image src={item.logo} alt="" fill sizes="96px" className="object-contain object-right" />
                    </span>
                  )}
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </section>

      <AnimatePresence>
        {active && (
          <PartnerPanel
            key={active.partner.id}
            partner={active.partner}
            opener={active.opener}
            areaName={areaName(active.partner.area)}
            copy={p}
            locale={locale}
            onDismiss={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function Select({ label, value, onChange, all, options }: { label: string; value: string; onChange: (v: string) => void; all: string; options: { v: string; l: string }[] }) {
  return (
    <label className="relative block border-b border-ink/20">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full cursor-pointer appearance-none bg-transparent py-2 pr-6 text-[0.95rem] text-ink outline-none">
        <option value="">{value ? all : label}</option>
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.l}
          </option>
        ))}
      </select>
      <svg viewBox="0 0 8 12" aria-hidden className="pointer-events-none absolute top-1/2 right-0 h-3 w-2 -translate-y-1/2 text-ink" fill="currentColor">
        <path d="M4 0 8 4.5H0ZM4 12 0 7.5h8Z" />
      </svg>
    </label>
  );
}
