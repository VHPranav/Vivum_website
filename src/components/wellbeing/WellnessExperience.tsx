"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { Content } from "@/content";
import { localePath, type Locale } from "@/i18n/config";
import { useLenis } from "@/components/SmoothScroll";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { FillText, SplitLines } from "@/components/motion/Text";
import { Rise } from "@/components/motion/Rise";
import { Arrow } from "@/components/ui/Kit";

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

const dot = <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />;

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
    <div className="flex max-h-[inherit] flex-col rounded-3xl border border-white/20 bg-navy-ink/75 text-white shadow-2xl backdrop-blur-xl">
      <div role="tablist" aria-label={p.name} className="flex shrink-0 gap-1 border-b border-white/15 p-2">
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
            className={`min-h-10 flex-1 rounded-full px-3 text-[0.8125rem] font-medium transition-colors duration-300 ${tab === x.id ? "bg-white text-navy" : "text-white/75 hover:bg-white/10 hover:text-white"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab}`} data-lenis-prevent className="min-h-[13rem] p-6 text-[0.9375rem] leading-relaxed lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pb-10 lg:[mask-image:linear-gradient(to_bottom,black_calc(100%-2rem),transparent)] lg:[scrollbar-color:rgba(255,255,255,0.35)_transparent] lg:[scrollbar-width:thin]">
        {tab === "about" && (
          <div key="about" className="fade-rise">
            <p className="font-serif text-[1.375rem] leading-[1.3] font-light text-white">{p.description[0]}</p>
            <div className="mt-5 rounded-xl bg-white/10 p-4">
              <p className="text-[0.8125rem] font-medium text-lime">{t.idealFor}</p>
              <p className="mt-1.5 text-[0.9375rem] text-white/90">{p.idealFor}</p>
            </div>
            {note && <p className="mt-4 border-l-2 border-lime pl-3 text-white">{note}</p>}
            {p.description.length > 1 && (
              <details className="group mt-4 border-t border-white/15 pt-1">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-[0.875rem] font-medium text-white/90 hover:text-white">
                  {t.readMore}
                  <span aria-hidden className="text-lg transition-transform duration-300 group-open:rotate-45">+</span>
                </summary>
                <div className="space-y-3 pt-1 text-white/85">{p.description.slice(1).map((d, k) => <p key={k}>{d}</p>)}</div>
              </details>
            )}
          </div>
        )}
        {tab === "included" && (
          <ul key="included" className="fade-rise divide-y divide-white/10">
            {p.includes.map((it, i) => (
              <li key={i} className="flex items-start gap-3 py-3 text-white/90 first:pt-0 last:pb-0">
                <svg aria-hidden viewBox="0 0 16 16" className="mt-[0.2em] h-4 w-4 shrink-0 text-lime" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3.2 3L13 4.5" /></svg>
                {it}
              </li>
            ))}
          </ul>
        )}
        {tab === "days" && (
          <div key="days" className="fade-rise">
            <p className="text-[0.8125rem] text-white/60">{t.pickDay}</p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={t.pickDay}>
              {p.structure.map((s) => (
                <button
                  key={s.days}
                  type="button"
                  aria-pressed={day === s.days}
                  onClick={() => setDay(s.days)}
                  className={`min-h-10 min-w-12 rounded-full border px-4 text-sm font-medium transition-colors duration-300 ${day === s.days ? "border-white bg-white text-navy" : "border-white/30 text-white hover:border-white"}`}
                >
                  {s.days}
                </button>
              ))}
            </div>
            <div key={day} className="fade-rise mt-5 flex items-start gap-4 rounded-xl bg-white/10 p-4">
              <p className="shrink-0 text-center"><span className="block font-serif text-5xl leading-none font-light text-lime">{step.days}</span><span className="mt-1 block text-[0.75rem] text-white/70">{step.days === 1 ? t.day : t.days}</span></p>
              <p className="pt-1 text-white/90">{step.text}</p>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-white/15 p-4">
        <Link
          href={`${programmesPath(locale)}?programme=${p.id}${tab === "days" ? `&duration=${day}` : ""}#enquiry`}
          className="group/cta inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-5 text-sm font-medium text-navy transition-colors hover:bg-lime"
        >
          {t.enquireAbout} {shortName(p.name)}
          <Arrow className="h-3 w-4 transition-transform group-hover/cta:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Pinned showcase (desktop) and stacked list (phones and tablets)                                */

function Showcase({ w, t, locale }: { w: Wellness; t: WellnessText; locale: Locale }) {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const lenis = useLenis();
  const list = w.programmes;
  const count = list.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            setActive(Math.min(count - 1, Math.floor(self.progress * count)));
            if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const jump = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const target = top + (el.offsetHeight - window.innerHeight) * ((i + 0.5) / count);
    if (lenis) lenis.scrollTo(target, { duration: 1.6 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <>
      {/* Desktop: pinned, one programme per scroll stage */}
      <section ref={root} aria-label={t.showcaseLabel} className="relative hidden bg-navy-ink text-white lg:block" style={{ height: `${count * 125}svh` }}>
        <div className="sticky top-0 h-svh overflow-hidden">
          {list.map((p, i) => {
            const on = active === i;
            const ph = photoOf(p.id);
            return (
              <div key={p.id} aria-hidden className="absolute inset-0 transition-opacity duration-[1200ms] ease-out motion-reduce:transition-none" style={{ opacity: on ? 1 : 0 }}>
                <Image src={ph.src} alt="" fill sizes="100vw" quality={82} className={`object-cover transition-transform duration-[3200ms] ease-out motion-reduce:transition-none ${on ? "scale-100" : "scale-[1.14]"}`} style={{ objectPosition: ph.position }} />
              </div>
            );
          })}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,29,58,0.86),rgba(11,29,58,0.5)_55%,rgba(11,29,58,0.3)),linear-gradient(0deg,rgba(11,29,58,0.7),transparent_45%)]" />

          {/* Programme rail */}
          <ul className="absolute inset-x-0 top-24 z-10 flex justify-center gap-2" aria-label={t.showcaseLabel}>
            {list.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => jump(i)}
                  aria-current={active === i ? "true" : undefined}
                  className={`rounded-full px-4 py-2 text-[0.8125rem] transition-colors duration-500 ${active === i ? "bg-white text-navy" : "text-white/70 hover:text-white"}`}
                >
                  <span className="font-serif opacity-60">{pad(p.number)}</span> {shortName(p.name)}
                </button>
              </li>
            ))}
          </ul>

          {list.map((p, i) => {
            const on = active === i;
            const ease = "cubic-bezier(0.2,0.7,0.2,1)";
            return (
              <div key={p.id} inert={!on} aria-hidden={!on} className={`absolute inset-0 ${on ? "" : "pointer-events-none"}`}>
                <span aria-hidden className="pointer-events-none absolute top-24 right-6 font-serif text-[24vw] leading-none font-light text-white/[0.08] transition-all duration-[1400ms] motion-reduce:transition-none" style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(12%)" }}>
                  {pad(p.number)}
                </span>

                <div className="absolute top-[24svh] left-10 max-w-[52vw] xl:left-[8.3%]">
                  <p className="text-[0.8125rem] font-medium tracking-wide text-lime transition-opacity duration-700" style={{ opacity: on ? 1 : 0, transitionDelay: on ? "200ms" : "0ms" }}>
                    {pad(p.number)} / {pad(count)} · {p.subtitle}
                  </p>
                  <h3 className="mt-4 font-serif text-[clamp(3rem,6.2vw,8rem)] leading-[0.96] font-medium tracking-[-0.02em]">
                    {p.name.split(" ").map((word, k) => (
                      <span key={k} className="-my-[0.2em] inline-block overflow-hidden py-[0.2em] align-bottom">
                        <span className="inline-block motion-reduce:transition-none" style={{ transform: on ? "none" : "translateY(135%)", transition: `transform 950ms ${ease} ${on ? 250 + k * 70 : 0}ms` }}>
                          {word}&nbsp;
                        </span>
                      </span>
                    ))}
                  </h3>
                </div>

                <p className="absolute bottom-12 left-10 max-w-[26rem] text-[1.375rem] leading-[1.3] text-white/90 transition-all duration-1000 motion-reduce:transition-none xl:left-[8.3%]" style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(1.5rem)", transitionDelay: on ? "550ms" : "0ms" }}>
                  {p.tagline}
                </p>

                <div className="absolute right-10 bottom-10 max-h-[calc(100svh-10.5rem)] w-[min(31rem,42vw)] transition-all duration-1000 motion-reduce:transition-none" style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(2rem)", transitionDelay: on ? "650ms" : "0ms" }}>
                  <ProgrammePanel p={p} t={t} locale={locale} />
                </div>
              </div>
            );
          })}

          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
            <span ref={bar} className="block h-full origin-left scale-x-0 bg-lime" />
          </div>
        </div>
      </section>

      {/* Phones and tablets: stacked */}
      <section aria-label={t.showcaseLabel} className="bg-navy-ink py-14 text-white lg:hidden">
        <Rise as="ul" className="container-page mx-auto grid max-w-3xl gap-14">
          {list.map((p) => {
            const ph = photoOf(p.id);
            return (
              <li key={p.id} data-rise>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:aspect-[16/11]">
                  <Image src={ph.src} alt="" fill sizes="(min-width: 768px) 48rem, 92vw" quality={80} className="object-cover" style={{ objectPosition: ph.position }} />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(0deg,rgba(11,29,58,0.94),rgba(11,29,58,0.72)_45%,rgba(11,29,58,0.4))]" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[0.75rem] font-medium tracking-wide text-lime">{pad(p.number)} / {pad(count)} · {p.subtitle}</p>
                    <h3 className="mt-2 font-serif text-[clamp(2.4rem,10vw,3.4rem)] leading-[0.98] font-medium">{p.name}</h3>
                    <p className="mt-3 text-base text-white/85">{p.tagline}</p>
                  </div>
                </div>
                <div className="mt-4"><ProgrammePanel p={p} t={t} locale={locale} /></div>
              </li>
            );
          })}
        </Rise>
      </section>
    </>
  );
}

/* -------------------------------------------------------------------------------------------- */
/* Duration explorer: pick a length of stay, see what each programme offers                       */

function Durations({ w, t, locale }: { w: Wellness; t: WellnessText; locale: Locale }) {
  const [days, setDays] = useState<number>(w.durations[0].days);
  const max = Math.max(...w.durations.map((d) => d.days));
  const current = w.durations.find((d) => d.days === days) ?? w.durations[0];

  return (
    <section aria-labelledby="durations-title" className="bg-cream py-24 md:py-36">
      <div className="container-page">
        <p className="label flex items-center gap-2">{dot}{t.durationHint}</p>
        <SplitLines as="h2" id="durations-title" className="display-l mt-5 max-w-[18ch] text-navy">{w.durationsTitle}</SplitLines>
        <p className="mt-5 max-w-2xl text-lg text-ink/80">{w.durationsLead}</p>

        <div role="group" aria-label={w.durationsTitle} className="mt-14 flex flex-wrap items-end gap-x-[clamp(1.25rem,4vw,4.5rem)] gap-y-4">
          {w.durations.map((d) => (
            <button
              key={d.days}
              type="button"
              aria-pressed={days === d.days}
              onClick={() => setDays(d.days)}
              className={`group/num text-left transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy ${days === d.days ? "text-navy" : "text-navy/20 hover:text-navy/55"}`}
            >
              <span className="block font-serif text-[clamp(3.5rem,1.5rem+9vw,11rem)] leading-[0.9] font-light tracking-[-0.03em]">{d.days}</span>
              <span className="mt-1 block text-[0.8125rem] font-medium">{d.days === 1 ? t.day : t.days}</span>
            </button>
          ))}
        </div>

        <div aria-hidden className="mt-8 h-px bg-navy/15">
          <div className="h-px origin-left bg-navy transition-transform duration-700 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${days / max})` }} />
        </div>
        <p key={days} className="fade-rise mt-6 font-serif text-[clamp(1.6rem,1rem+2vw,3rem)] leading-tight font-light text-navy" aria-live="polite">{current.label}</p>

        <ul key={`list-${days}`} className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
          {w.programmes.map((p, i) => {
            const s = p.structure.find((x) => x.days === days);
            if (!s) return null;
            return (
              <li key={p.id} className="fade-rise grid gap-3 py-6 lg:grid-cols-[4rem_minmax(0,18rem)_1fr_auto] lg:items-baseline lg:gap-8" style={{ animationDelay: `${i * 70}ms` }}>
                <span className="font-serif text-sm text-navy/50">{pad(p.number)}</span>
                <h3 className="text-xl font-medium text-navy">{p.name}</h3>
                <p className="text-base leading-relaxed text-ink/85">{s.text}</p>
                <Link href={`${programmesPath(locale)}?programme=${p.id}&duration=${days}#enquiry`} className="group/cta inline-flex items-center gap-3 text-sm font-medium text-navy">
                  <span className="link-u">{t.enquireAbout}</span>
                  <Arrow className="h-3 w-4 transition-transform group-hover/cta:translate-x-1" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------------------------- */

export function WellnessExperience({ w, t, locale }: { w: Wellness; t: WellnessText; locale: Locale }) {
  return (
    <>
      <section aria-labelledby="wellness-title" className="bg-paper py-24 md:py-40">
        <div className="container-page">
          <p className="label flex items-center gap-2">{dot}{w.tagline}</p>
          <SplitLines as="h2" id="wellness-title" className="mt-6 max-w-[14ch] font-serif text-[clamp(3.1rem,0.9rem+7.6vw,9.5rem)] leading-[0.95] font-medium tracking-[-0.02em] text-navy">
            {w.title}
          </SplitLines>
          <FillText as="p" className="mt-14 max-w-5xl font-serif text-[clamp(1.5rem,0.9rem+1.9vw,2.9rem)] leading-[1.18] font-light text-navy">
            {w.intro[0]}
          </FillText>
          <div className="mt-14 grid gap-8 md:grid-cols-2 md:gap-16">
            {w.intro.slice(1).map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-ink/80">{p}</p>
            ))}
          </div>
        </div>
      </section>

      <Showcase w={w} t={t} locale={locale} />
      <Durations w={w} t={t} locale={locale} />

      <section aria-labelledby="personalisation-title" className="bg-navy-ink py-24 text-white md:py-40">
        <div className="container-page">
          <p id="personalisation-title" className="label flex items-center gap-2 !text-white/60">{dot}{w.personalisationTitle}</p>
          <FillText as="p" className="mt-10 max-w-5xl font-serif text-[clamp(1.75rem,1rem+2.8vw,3.8rem)] leading-[1.12] font-light text-white">
            {w.personalisation[0]}
          </FillText>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-white/70">{w.personalisation[1]}</p>
          <aside role="note" className="mt-16 max-w-4xl rounded-2xl border border-white/20 p-6 text-base leading-relaxed text-white/85 md:p-8">{w.disclaimer}</aside>
        </div>
      </section>

      <section aria-labelledby="wellness-cta-title" className="bg-paper py-24 md:py-36">
        <div className="container-page">
          <SplitLines as="h2" id="wellness-cta-title" className="display-xl max-w-[12ch] text-navy">{w.ctaTitle}</SplitLines>
          <p className="mt-8 max-w-2xl text-xl leading-snug text-ink/80">{w.ctaLead}</p>
          <a href="#enquiry" className="group/cta mt-10 inline-flex min-h-12 items-center gap-3 rounded-full bg-navy px-7 text-base font-medium text-white transition-colors hover:bg-navy-deep">
            {t.cta}
            <Arrow className="h-3 w-4 transition-transform group-hover/cta:translate-x-1" />
          </a>
        </div>
      </section>
    </>
  );
}
