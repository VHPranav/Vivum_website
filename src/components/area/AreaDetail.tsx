"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { localePath, type Locale } from "@/i18n/config";
import type { AreaPage } from "@/content/en/areas";
import { EnquiryAnchor } from "@/components/forms/EnquiryAnchor";
import { AreaSymbol } from "@/components/AreaSymbol";
import { Clouds } from "@/components/home/Clouds";
import { FillText, SplitLines } from "@/components/motion/Text";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

type Other = { id: string; href: string; title: [string, string]; lede: string; facts: AreaPage["facts"] };
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Area page after the Tresmares Capital solution pages:
 * symbol hero + facts row → scattered gallery with sticky text → grey table → other areas.
 */
export function AreaDetail({ page, others, locale, otherLabel, afterHero, children }: { page: AreaPage; others: Other[]; locale: Locale; otherLabel: string; afterHero?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <>
      <AreaHero page={page} image={page.gallery.images[0]} />
      {afterHero}
      <Gallery gallery={page.gallery} />
      {page.table && <Table table={page.table} cta={page.cta} locale={locale} />}
      {children}
      <OtherAreas others={others} locale={locale} label={otherLabel} />
    </>
  );
}

function Facts({ facts, className = "", spread = false }: { facts: AreaPage["facts"]; className?: string; spread?: boolean }) {
  return (
    <dl className={spread ? `grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:flex md:justify-between md:gap-x-8 ${className}` : `grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6 ${className}`}>
      {facts.map((f) => (
        <div key={f.k} data-fact>
          <dt className="text-[0.675rem] font-medium tracking-[0.02em] text-navy uppercase">{f.k}</dt>
          <dd className="mt-1 text-[0.675rem] font-bold text-navy">{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}

function AreaHero({ page, image }: { page: AreaPage; image: string }) {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-fact]", { y: 14, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", delay: 0.7 });
    },
    { scope: root },
  );
  return (
    <section ref={root} aria-labelledby="area-title" className="relative min-h-[100svh] overflow-hidden bg-white pt-[4.5rem]">
      <div aria-hidden className="absolute inset-0">
        <Image src={image} alt="" fill preload sizes="100vw" quality={90} className="object-cover" />
        <Clouds progressRef={progress} className="absolute inset-0 [&[data-fallback]]:hidden" />
      </div>
      <div className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-end gap-12 px-5 pt-8 pb-6 md:px-6 md:pt-6">
        {/* soft cloud bank behind the copy so it reads over any photo */}
        <div aria-hidden className="pointer-events-none absolute bottom-[-10%] left-[-15%] h-[85%] w-[80%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.97),rgba(255,255,255,0.85)_50%,rgba(255,255,255,0)_100%)] blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-white/95 to-white/0" />
        {/* Oversized two-line title centred on the viewport (horizontally and vertically), set tight like the Tresmares solution pages.
            The size fits the longest line so nothing overflows. */}
        <div className="relative flex min-h-[9rem] flex-1 items-center justify-center md:pointer-events-none md:absolute md:inset-x-6 md:-top-[4.5rem] md:bottom-0 md:z-[1] md:grid md:min-h-0 md:place-items-center">
          {/* Soft cloud banks behind the title so it stays readable over any photo. */}
          <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-[150%] w-[115%] max-w-none -translate-x-1/2 -translate-y-1/2">
            <div className="absolute top-[18%] left-[12%] h-[62%] w-[52%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(255,255,255,0.55)_55%,rgba(255,255,255,0)_100%)] blur-2xl" />
            <div className="absolute top-[8%] right-[10%] h-[58%] w-[48%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.85),rgba(255,255,255,0.5)_55%,rgba(255,255,255,0)_100%)] blur-2xl" />
            <div className="absolute bottom-[6%] left-[28%] h-[56%] w-[56%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(255,255,255,0.55)_55%,rgba(255,255,255,0)_100%)] blur-2xl" />
            <div className="absolute top-[30%] left-[30%] h-[44%] w-[42%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.8),rgba(255,255,255,0)_100%)] blur-xl" />
          </div>
          <h1
            id="area-title"
            style={{ "--title-size": `${Math.min(8.5, 70 / (0.52 * Math.max(page.title[0].length, page.title[1].length))).toFixed(2)}vw` } as React.CSSProperties}
            className="relative z-[1] mx-auto max-w-full text-center text-[clamp(2.75rem,1rem+8vw,4.5rem)] leading-[1.02] font-normal tracking-[-0.04em] text-navy md:text-[length:var(--title-size)] md:leading-[0.76]"
          >
            <SplitLines as="span" on="load" delay={0.1} className="block">
              {page.title[0]}
            </SplitLines>
            <SplitLines as="span" on="load" delay={0.2} className="block">
              {page.title[1]}
            </SplitLines>
          </h1>
        </div>
        <div className="relative">
          {/* Narrow lede column bottom-left with the enquiry button opposite, then the facts spread
              across the full width. Keeping the button out of the left stack leaves the centred title clear. */}
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <SplitLines as="p" on="load" delay={0.4} stagger={0.04} className={`${page.lede.length > 140 ? "max-w-[22rem]" : "max-w-[17rem]"} text-[1.125rem] leading-[1.25] font-medium tracking-[-0.02em] text-navy`}>
              {page.lede}
            </SplitLines>
            <EnquiryAnchor className="inline-flex min-h-12 items-center bg-navy px-6 py-3 text-sm font-medium text-white md:mr-16">
              {page.cta.label}
            </EnquiryAnchor>
          </div>
          <Facts facts={page.facts} spread className="mt-9 md:pr-16" />
        </div>
      </div>
    </section>
  );
}

/**
 * Four large photos scattered around the heading (Tresmares gallery). Laid out in rows with clear
 * gaps so text never sits on a photo; each photo drifts only slightly on scroll.
 */
function Gallery({ gallery }: { gallery: AreaPage["gallery"] }) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      root.current!.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
        const d = Number(el.dataset.speed);
        gsap.fromTo(el, { yPercent: d }, { yPercent: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: root },
  );
  const [a, b, c, d] = gallery.images;
  const img = (src: string, cls: string, speed: number, sizes: string) => (
    <div className={`overflow-hidden bg-white ${cls}`}>
      <div data-speed={speed} className="relative h-[112%] -translate-y-[6%]">
        <Image src={src} alt="" fill loading="eager" sizes={sizes} quality={90} className="object-cover grayscale" />
      </div>
    </div>
  );
  return (
    <section ref={root} className="bg-white py-[6vw]">
      <div className="grid grid-cols-2 items-start gap-x-5 gap-y-10 px-5 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-0 lg:px-0">
        {img(a, "aspect-square w-full lg:col-span-2 lg:col-start-1 lg:row-start-1", 5, "(min-width: 1024px) 17vw, 45vw")}
        {img(b, "mt-10 aspect-[4/5] w-full lg:col-span-3 lg:col-start-10 lg:row-span-3 lg:row-start-1 lg:mt-[10vw]", 5, "(min-width: 1024px) 25vw, 45vw")}
        <FillText as="h2" className="col-span-2 text-[clamp(2rem,3.6vw,4.5rem)] leading-[1.05] font-medium tracking-[-0.04em] text-navy lg:col-span-5 lg:col-start-4 lg:row-start-2 lg:mt-[5vw]">
          {gallery.heading}
        </FillText>
        <p className="col-span-2 max-w-[24rem] text-lg leading-[1.35] text-navy lg:col-span-3 lg:col-start-6 lg:row-start-3 lg:mt-8 lg:text-xl">
          {gallery.text}
        </p>
      </div>
      {/* row 3: two photos */}
      <div className="mt-12 flex items-start justify-between gap-5 pr-5 md:mt-[4vw] md:pr-[6vw]">
        {img(c, "aspect-[3/2] w-[54vw] md:w-[38vw]", 5, "(min-width: 768px) 38vw, 54vw")}
        {img(d, "mt-[20vw] aspect-[4/5] w-[30vw] md:mt-[10vw] md:w-[24vw]", 5, "(min-width: 768px) 24vw, 30vw")}
      </div>
    </section>
  );
}

function Table({ table, cta, locale }: { table: NonNullable<AreaPage["table"]>; cta: AreaPage["cta"]; locale: Locale }) {
  return (
    <section aria-label={table.columns[0]} className="service-overview px-5 py-[8vw] md:px-[2.4vw] md:py-[7vw]">
      <div className="grid gap-10 md:grid-cols-2">
        <SplitLines as="p" className="max-w-[30rem] text-[1.25rem] leading-[1.3] font-medium text-navy md:text-[1.6rem]">
          {table.intro}
        </SplitLines>
        <h2 className="min-w-0 text-[clamp(2rem,9vw,3rem)] leading-[1.02] font-medium tracking-[-0.035em] text-navy md:text-[clamp(2rem,4.5vw,6.5rem)]">
          <SplitLines as="span" className="block">{table.heading[0]}</SplitLines>
          <SplitLines as="span" className="block">{table.heading[1]}</SplitLines>
        </h2>
      </div>
      <div className="mt-[6vw]">
        <div className="hidden grid-cols-12 border-b border-navy/15 pb-3 text-[0.675rem] text-navy/50 md:grid">
          <span className="col-span-5">{table.columns[0]}</span>
          <span className="col-span-3">{table.columns[1]}</span>
          <span className="col-span-2">{table.columns[2]}</span>
          <span className="col-span-2 text-right">{table.columns[3]}</span>
        </div>
        {table.groups.map((g) => (
          <div key={g.name} className="grid grid-cols-1 gap-4 border-b border-navy/15 py-8 md:grid-cols-12 md:py-10">
            <h3 className="text-[1.75rem] leading-[1.05] font-medium tracking-[-0.015em] text-navy md:col-span-5 md:max-w-[14ch] md:text-[clamp(1.5rem,0.6rem+1.6vw,2.25rem)]">{g.name}</h3>
            <ul className="space-y-3 md:col-span-7">
              {g.rows.map((r, i) => (
                <li key={i} className="grid grid-cols-7 gap-4 text-[0.75rem] leading-snug text-navy">
                  <span className="col-span-4 md:col-span-3">{r[0]}</span>
                  <span className="hidden md:col-span-2 md:block">{r[1]}</span>
                  <span className="col-span-3 text-right md:col-span-2">{r[2]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
        {table.note ? <p className="max-w-md text-[0.75rem] text-navy/60">{table.note}</p> : <span />}
        <Link href={cta.href.startsWith("#") ? cta.href : localePath(locale, cta.href)} className="inline-flex min-h-12 items-center bg-navy px-7 text-[0.825rem] font-medium text-white transition-colors hover:bg-navy/90">
          {cta.label}
        </Link>
      </div>

    </section>
  );
}

/** "Other solutions": big two-line names that open to show facts over a faint symbol. */
function OtherAreas({ others, locale, label }: { others: Other[]; locale: Locale; label: string }) {
  const [open, setOpen] = useState(0);
  return (
    <section aria-labelledby="other-areas" className="bg-white px-5 py-[8vw] md:px-[2.4vw]">
      <p id="other-areas" className="border-b border-navy/15 pb-3 text-[0.675rem] text-navy/50">
        {label}
      </p>
      <ul>
        {others.map((o, i) => {
          const isOpen = open === i;
          return (
            <li key={o.id} onMouseEnter={() => setOpen(i)} className="relative border-b border-navy/15">
              <div className="relative overflow-hidden">
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      aria-hidden
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.8, ease }}
                      className="pointer-events-none absolute inset-y-[8%] left-[30%] hidden w-[34%] md:block"
                    >
                      <AreaSymbol id={o.id} mono className="h-full w-full text-navy/[0.05]" />
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="relative grid grid-cols-1 gap-6 md:grid-cols-12">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(i)} className="py-8 text-left md:col-span-8">
                    <span className="block text-[clamp(2rem,1rem+3vw,3.75rem)] leading-[0.98] font-medium tracking-[-0.02em] text-navy">
                      {o.title[0]}
                      <br />
                      {o.title[1]}
                    </span>
                  </button>
                  <div className="flex items-start justify-end gap-6 pt-8 md:col-span-4">
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease, delay: 0.1 }} className="hidden max-w-[17rem] md:block">
                          <p className="text-[0.8rem] leading-snug text-navy/80">{o.lede}</p>
                          <Link href={localePath(locale, o.href)} className="link-u mt-4 inline-block text-[0.8rem] font-medium text-navy">
                            Explore
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <span aria-hidden className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center border border-navy/20 text-[0.8rem] text-navy">
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.8, ease }} className="overflow-hidden">
                      <div className="relative flex min-h-[14rem] flex-col justify-end gap-6 pb-8 md:min-h-[17rem]">
                        <Facts facts={o.facts.slice(0, 4)} className="lg:!grid-cols-4" />
                        <Link href={localePath(locale, o.href)} className="link-u self-start text-[0.8rem] font-medium text-navy md:hidden">
                          Explore
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
