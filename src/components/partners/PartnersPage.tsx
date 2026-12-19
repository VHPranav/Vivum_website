"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Locale } from "@/i18n/config";
import type { Content } from "@/content";
import type { Partner } from "@/content/en/partners";
import { Hero } from "@/components/home/Hero";
import { Frame } from "@/components/home/Frame";
import { PartnerPanel } from "./PartnerPanel";

const ease = [0.22, 1, 0.36, 1] as const;
const line = "border-[#e8e6e3]";

/** Partners — after the Tresmares Capital Portfolio page: title, filters, tile grid, side panel. */
export function PartnersPage({ p, divisions, locale, ui, emptyText, noMatchText }: { p: Content["partnersPage"]; ui: Content["ui"]; divisions: Content["divisions"]; locale: Locale; emptyText: string; noMatchText: string }) {
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [active, setActive] = useState<{ partner: Partner; opener: HTMLButtonElement } | null>(null);
  const areaName = (id: string) => divisions.find((d) => d.id === id)?.name ?? id;
  const types = useMemo(() => [...new Set(p.items.map((i) => i.type))], [p.items]);
  const shown = p.items.filter((i) => (!area || i.area === area) && (!type || i.type === type));

  return (
    <>
      <Hero
        locale={locale}
        hero={{ h1: p.title.join(" "), lines: p.title.map((text) => ({ text })), lede: p.lede, primary: { label: "", href: "#partners-list" } }}
        ui={ui}
        image="/images/vivum-hero.webp"
        wash
        short
        wideLede
      />

      <Frame id="partners-list" labelledBy="partners-heading">
        <h2 id="partners-heading" className="sr-only">{p.title.join(" ")}</h2>
        {p.items.length > 0 && (
          <div className={`grid gap-4 px-5 py-8 sm:grid-cols-2 md:px-8 lg:max-w-[50%] ${line}`}>
            <p className="text-[0.75rem] text-[#666] sm:col-span-2">{p.filterLabel}</p>
            <Select label={p.filters.area} value={area} onChange={setArea} all={p.all} options={divisions.map((d) => ({ v: d.id, l: d.name }))} />
            <Select label={p.filters.type} value={type} onChange={setType} all={p.all} options={types.map((t) => ({ v: t, l: t }))} />
          </div>
        )}
        {p.items.length === 0 && <p className="px-5 py-16 text-center text-base text-[#666] md:px-8">{emptyText}</p>}
        {p.items.length > 0 && shown.length === 0 && (
          <p role="status" className="px-5 py-16 text-center text-base text-[#666] md:px-8">{noMatchText}</p>
        )}
        {shown.length > 0 && (
          <ul className={`grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-3 ${line}`}>
            <AnimatePresence mode="popLayout">
              {shown.map((item) => (
                <motion.li key={item.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} className={`border-r border-b ${line}`}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={(event) => setActive({ partner: item, opener: event.currentTarget })}
                    className="group relative flex h-56 w-full cursor-pointer flex-col items-start justify-between bg-white p-6 text-left text-[#111] transition-colors duration-300 hover:bg-neutral-50 motion-reduce:transition-none md:p-8"
                  >
                    <span>
                      <span className="block text-[0.75rem] text-[#666]">{areaName(item.area)}</span>
                      <span className="mt-3 block text-xl leading-tight font-medium">{item.name}</span>
                      <span className="mt-1.5 block text-[0.9375rem] text-[#666]">{item.role}</span>
                    </span>
                    <span className="inline-flex items-center gap-2 text-[0.875rem] font-medium">
                      <span className="link-u">{p.moreInfo}</span>
                      <svg aria-hidden="true" viewBox="0 0 14 14" className="size-[13px] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.2">
                        <path d="M1 7h12m-4.5-4.5L13 7l-4.5 4.5" />
                      </svg>
                    </span>
                    {item.logo && (
                      <span aria-hidden="true" className="absolute right-6 bottom-6 block h-8 w-20 md:right-8 md:bottom-8 md:h-10 md:w-24">
                        <Image src={item.logo} alt="" fill sizes="96px" className="object-contain object-right" />
                      </span>
                    )}
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </Frame>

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
    <label className="relative block border-b border-black/20">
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
