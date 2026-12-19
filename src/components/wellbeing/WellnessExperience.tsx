"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import type { Content } from "@/content";
import { localePath, type Locale } from "@/i18n/config";
import { Arrow } from "@/components/ui/Kit";
import { Frame, FrameHead } from "@/components/home/Frame";

/**
 * VIVUM Ayurvedic Wellness Experiences (client document, Dec 2026), staged like the home page:
 * a pinned full-screen showcase that swaps programme as you scroll (title words slide through a
 * mask, photograph cross-fades and drifts), a duration explorer, and a statement that fills in
 * as you read. Every programme has a tabbed panel (overview, what is included, day by day).
 * The client's mandatory disclaimers stay visible on the page.
 * Photographs are existing site images used as stand-ins until wellness photography is supplied.
 */
type Wellness = Content["wellness"];
type WellnessText = Content["text"]["wellness"];
type Programme = Wellness["programmes"][number];

const photos: Record<string, { src: string; position: string }> = {
  "complete-wellness": { src: "/images/vivum-wellbeing.webp", position: "center" },
  "mind-balance": { src: "/images/value-01.webp", position: "70% center" },
  "healthy-body": { src: "/images/value-03.webp", position: "75% center" },
  "vitality-rasayana": { src: "/images/ayurveda-introduction.webp", position: "center" },
  "natural-beauty": { src: "/images/wheel-01.webp", position: "center" },
};
const photoOf = (id: string) => photos[id] ?? photos["complete-wellness"];
const shortName = (name: string) => name.split(" & ")[0];
const pad = (n: number) => String(n).padStart(2, "0");
const programmesPath = (locale: Locale) => localePath(locale, "/wellbeing/programmes");

const line = "border-[#e8e6e3]";

/* -------------------------------------------------------------------------------------------- */
/* Tabbed panel: overview / what is included / day by day (shared by desktop and mobile)          */

type TabId = "about" | "included" | "days";

function ProgrammePanel({ p, t, locale }: { p: Programme; t: WellnessText; locale: Locale }) {
  const uid = useId();
  const [tab, setTab] = useState<TabId>("about");
  const [day, setDay] = useState<number>(p.structure[0].days);
  const step = p.structure.find((s) => s.days === day) ?? p.structure[0];
  const tabs: { id: TabId; label: string }[] = [
    { id: "about", label: t.tabAbout },
    { id: "included", label: t.tabIncluded },
    { id: "days", label: t.tabDays },
  ];
  const note = "note" in p ? p.note : undefined;

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i + tabs.length - 1) % tabs.length : -1;
    if (next < 0) return;
    e.preventDefault();
    setTab(tabs[next].id);
    document.getElementById(`${uid}-tab-${tabs[next].id}`)?.focus();
  };

  return (
    <div className={`flex flex-col border bg-white text-[#111] ${line}`}>
      <div role="tablist" aria-label={p.name} className={`flex shrink-0 gap-1 border-b p-2 ${line}`}>
        {tabs.map((x, i) => (
          <button
            key={x.id}
            id={`${uid}-tab-${x.id}`}
            role="tab"
            type="button"
            aria-selected={tab === x.id}
            aria-controls={`${uid}-panel`}
            tabIndex={tab === x.id ? 0 : -1}
            onClick={() => setTab(x.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`min-h-10 flex-1 rounded-full px-3 text-[0.8125rem] font-medium transition-colors duration-300 ${tab === x.id ? "bg-black text-white" : "text-[#666] hover:bg-neutral-100 hover:text-[#111]"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} className="min-h-[13rem] p-6 text-[0.9375rem] leading-relaxed">
        {tab === "about" && (
          <div key="about" className="fade-rise">
            <p className="text-lg leading-snug font-medium">{p.description[0]}</p>
            <div className={`mt-5 border p-4 ${line}`}>
              <p className="text-[0.8125rem] font-medium text-[#666]">{t.idealFor}</p>
              <p className="mt-1.5 text-[0.9375rem]">{p.idealFor}</p>
            </div>
            {note && <p className="mt-4 border-l-2 border-black pl-3">{note}</p>}
            {p.description.length > 1 && (
              <details className={`group mt-4 border-t pt-1 ${line}`}>
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-[0.875rem] font-medium">
                  {t.readMore}
                  <span aria-hidden className="text-lg transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="space-y-3 pt-1 text-[#444]">{p.description.slice(1).map((d, k) => <p key={k}>{d}</p>)}</div>
              </details>
            )}
          </div>
        )}
        {tab === "included" && (
          <ul key="included" className="fade-rise divide-y divide-[#e8e6e3]">
            {p.includes.map((it, i) => (
              <li key={i} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <svg aria-hidden viewBox="0 0 16 16" className="mt-[0.2em] h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3.2 3L13 4.5" /></svg>
                {it}
              </li>
            ))}
          </ul>
        )}
        {tab === "days" && (
          <div key="days" className="fade-rise">
            <p className="text-[0.8125rem] text-[#666]">{t.pickDay}</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={t.pickDay}>
              {p.structure.map((s) => (
                <button
                  key={s.days}
                  type="button"
                  aria-pressed={day === s.days}
                  onClick={() => setDay(s.days)}
                  className={`min-h-10 min-w-12 rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${day === s.days ? "border-black bg-black text-white" : "border-[#d8d6d2] hover:border-black"}`}
                >
                  {s.days}
                </button>
              ))}
            </div>
            <div key={day} className={`fade-rise mt-5 flex items-start gap-4 border p-4 ${line}`}>
              <p className="shrink-0 text-center"><span className="block text-5xl leading-none font-light">{step.days}</span><span className="mt-1 block text-[0.75rem] text-[#666]">{step.days === 1 ? t.day : t.days}</span></p>
              <p className="pt-1">{step.text}</p>
            </div>
          </div>
        )}
      </div>

      <div className={`border-t p-4 ${line}`}>
        <Link
          href={`${programmesPath(locale)}?programme=${p.id}${tab === "days" ? `&duration=${day}` : ""}#enquiry`}
          className="group/cta inline-flex min-h-11 items-center gap-3 rounded-full bg-black px-5 text-sm font-medium text-white transition-colors hover:bg-[#333]"
        >
          {t.enquireAbout} {shortName(p.name)}
          <Arrow className="h-3 w-4 transition-transform group-hover/cta:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Programmes: one framed row each, photograph beside the programme panel                         */

function Showcase({ w, t, locale }: { w: Wellness; t: WellnessText; locale: Locale }) {
  const list = w.programmes;
  const count = list.length;
  return (
    <Frame labelledBy="programmes-list-title" innerClassName="text-[#111]">
      <h2 id="programmes-list-title" className="sr-only">{t.showcaseLabel}</h2>
      <ol aria-label={t.showcaseLabel}>
        {list.map((p) => {
          const ph = photoOf(p.id);
          return (
            <li key={p.id} className={`grid border-t first:border-t-0 lg:grid-cols-2 ${line}`}>
              <div className="relative flex min-h-[22rem] flex-col justify-end overflow-hidden">
                <Image src={ph.src} alt="" fill sizes="(min-width: 1180px) 590px, 100vw" quality={85} className="object-cover" style={{ objectPosition: ph.position }} />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="relative p-6 text-white md:p-8">
                  <p className="text-[0.8125rem] font-medium">{pad(p.number)} / {pad(count)} · {p.subtitle}</p>
                  <h3 className="mt-2 text-[clamp(1.75rem,1rem+2vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.02em]">{p.name}</h3>
                  <p className="mt-3 max-w-[30rem] text-base text-white/90">{p.tagline}</p>
                </div>
              </div>
              <div className={`px-5 py-8 md:px-8 md:py-10 max-lg:border-t lg:border-l ${line}`}><ProgrammePanel p={p} t={t} locale={locale} /></div>
            </li>
          );
        })}
      </ol>
    </Frame>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Duration explorer: pick a length of stay, see what each programme offers                       */

function Durations({ w, t, locale }: { w: Wellness; t: WellnessText; locale: Locale }) {
  const [days, setDays] = useState<number>(w.durations[0].days);
  const current = w.durations.find((d) => d.days === days) ?? w.durations[0];

  return (
    <Frame labelledBy="durations-title" innerClassName="text-[#111]">
      <FrameHead id="durations-title" title={w.durationsTitle} body={w.durationsLead} />
      <div role="group" aria-label={w.durationsTitle} className={`grid border-t ${line}`} style={{ gridTemplateColumns: `repeat(${w.durations.length}, minmax(0, 1fr))` }}>
        {w.durations.map((d) => (
          <button
            key={d.days}
            type="button"
            aria-pressed={days === d.days}
            onClick={() => setDays(d.days)}
            className={`border-b border-l px-3 py-8 text-center transition-colors duration-300 last:border-r focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black ${line} ${days === d.days ? "bg-black text-white" : "hover:bg-neutral-50"}`}
          >
            <span className="block text-[clamp(2rem,1rem+3vw,3.5rem)] leading-none font-light tracking-[-0.03em]">{d.days}</span>
            <span className="mt-2 block text-[0.8125rem] font-medium">{d.days === 1 ? t.day : t.days}</span>
          </button>
        ))}
      </div>
      <p key={days} className="fade-rise px-5 pt-8 pb-2 text-xl leading-snug font-medium md:px-8 md:text-2xl" aria-live="polite">{current.label}</p>

      <ul key={`list-${days}`} className={`mt-6 border-t ${line}`}>
        {w.programmes.map((p, i) => {
          const s = p.structure.find((x) => x.days === days);
          if (!s) return null;
          return (
            <li key={p.id} className={`fade-rise grid gap-3 border-b px-5 py-6 md:px-8 lg:grid-cols-[3rem_minmax(0,16rem)_1fr_auto] lg:items-baseline lg:gap-8 ${line}`} style={{ animationDelay: `${i * 70}ms` }}>
              <span className="text-sm text-[#666]">{pad(p.number)}</span>
              <h3 className="text-lg font-medium">{p.name}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-[#444]">{s.text}</p>
              <Link href={`${programmesPath(locale)}?programme=${p.id}&duration=${days}#enquiry`} className="group/cta inline-flex items-center gap-3 text-sm font-medium">
                <span className="link-u">{t.enquireAbout}</span>
                <Arrow className="h-3 w-4 transition-transform group-hover/cta:translate-x-1" />
              </Link>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

/* -------------------------------------------------------------------------------------------- */

export function WellnessExperience({ w, t, locale }: { w: Wellness; t: WellnessText; locale: Locale }) {
  return (
    <>
      <Frame labelledBy="wellness-title" innerClassName="text-[#111]">
        <FrameHead id="wellness-title" title={w.title} body={w.intro[0]} />
        {w.intro.length > 1 && (
          <div className={`grid gap-6 border-t px-5 py-10 md:grid-cols-2 md:gap-10 md:px-8 md:py-12 ${line}`}>
            {w.intro.slice(1).map((p, i) => (
              <p key={i} className="text-[0.9375rem] leading-relaxed text-[#444]">{p}</p>
            ))}
          </div>
        )}
      </Frame>

      <Showcase w={w} t={t} locale={locale} />
      <Durations w={w} t={t} locale={locale} />

      <Frame labelledBy="personalisation-title" innerClassName="text-[#111]">
        <div className="mx-auto max-w-[48rem] px-5 py-14 text-center md:px-8 md:py-20">
          <h2 id="personalisation-title" className="text-sm text-[#666]">{w.personalisationTitle}</h2>
          <p className="mt-6 text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] leading-[1.2] font-medium tracking-[-0.02em]">{w.personalisation[0]}</p>
          <p className="mx-auto mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-[#444]">{w.personalisation[1]}</p>
          <aside role="note" className={`mt-10 border p-6 text-left text-[0.9375rem] leading-relaxed text-[#444] ${line}`}>{w.disclaimer}</aside>
        </div>
      </Frame>

      <Frame labelledBy="wellness-cta-title" innerClassName="text-[#111]">
        <div className="px-5 py-14 text-center md:px-8 md:py-20">
          <h2 id="wellness-cta-title" className="heading-hero mx-auto max-w-[18ch]">{w.ctaTitle}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-snug text-[#444]">{w.ctaLead}</p>
          <a href="#enquiry" className="group/cta mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-black px-7 text-base font-medium text-white transition-colors hover:bg-[#333]">
            {t.cta}
            <Arrow className="h-3 w-4 transition-transform group-hover/cta:translate-x-1" />
          </a>
        </div>
      </Frame>
    </>
  );
}
