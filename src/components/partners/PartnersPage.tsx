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
export function PartnersPage({ p, divisions, locale }: { p: Content["partnersPage"]; divisions: Content["divisions"]; locale: Locale }) {
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [active, setActive] = useState<{ partner: Partner; opener: HTMLButtonElement } | null>(null);
  const areaName = (id: string) => divisions.find((d) => d.id === id)?.name ?? id;
  const types = useMemo(() => [...new Set(p.items.map((i) => i.type))], [p.items]);
  const shown = p.items.filter((i) => (!area || i.area === area) && (!type || i.type === type));

  return (
    <>
      <section aria-labelledby="partners-title" className="bg-white px-5 pt-[calc(4.5rem+10vw)] md:px-6 md:pt-[calc(4.5rem+7vw)]">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="order-2 flex flex-col justify-end md:order-1">
            <SplitLines as="p" on="load" delay={0.3} className="max-w-[17rem] text-[1.125rem] leading-[1.25] font-medium text-ink">
              {p.lede}
            </SplitLines>
          </div>
          <h1 id="partners-title" className="order-1 text-[clamp(3rem,1rem+6vw,7.5rem)] leading-[0.92] font-medium tracking-[-0.035em] text-ink md:order-2">
            <SplitLines as="span" on="load" delay={0.1} className="block">
              {p.title[0]}
            </SplitLines>
            <SplitLines as="span" on="load" delay={0.2} className="block">
              {p.title[1]}
            </SplitLines>
          </h1>
        </div>

        {p.items.length > 0 && <div className="mt-[4vw] pb-6">
          <p className="text-[0.675rem] text-ink/50">{p.filterLabel}</p>
          <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 md:w-1/2">
            <Select label={p.filters.area} value={area} onChange={setArea} all={p.all} options={divisions.map((d) => ({ v: d.id, l: d.name }))} />
            <Select label={p.filters.type} value={type} onChange={setType} all={p.all} options={types.map((t) => ({ v: t, l: t }))} />
          </div>
        </div>}
        {p.items.length === 0 && (
          <p className="py-12 text-base text-muted">Partner profiles will be published once approved.</p>
        )}
      </section>

      <section aria-label={p.title.join(" ")} className="bg-white">
        <ul className="grid grid-cols-2 border-t border-l border-ink/10 md:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease }}
                className="border-r border-b border-ink/10"
              >
                <button type="button" aria-haspopup="dialog" onClick={(event) => setActive({ partner: item, opener: event.currentTarget })} className="group relative flex aspect-[5/4] w-full items-center justify-center overflow-hidden bg-white px-6 text-center">
                  {item.photo && <Image
                    src={item.photo}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    quality={90}
                    className="scale-105 object-cover opacity-0 grayscale transition-[opacity,transform] duration-700 ease-[var(--ease-calm)] group-hover:scale-100 group-hover:opacity-100"
                  />}
                  <span className={item.photo ? "relative transition-opacity duration-500 group-hover:opacity-0" : "relative"}>
                    {item.logo && <span aria-hidden="true" className="relative mx-auto mb-4 block h-14 w-28 md:h-16 md:w-32"><Image src={item.logo} alt="" fill sizes="128px" className="object-contain" /></span>}
                    <span className="block text-[1.05rem] leading-tight font-semibold tracking-[0.04em] text-ink uppercase">{item.name}</span>
                    <span className="mt-1.5 block text-[0.65rem] text-ink/45">{item.role}</span>
                  </span>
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
