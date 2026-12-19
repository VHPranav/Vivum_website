"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { Rise } from "@/components/motion/Rise";
import { FillText } from "@/components/motion/Text";
import { Frame } from "./Frame";

/**
 * Facts: sticky intro text on the left, two staggered columns of outlined cards on the right,
 * each with a large embossed symbol (no decorative numbers, 16 Dec review).
 */
export function FactsGrid({ locale, facts, text }: { locale: Locale; facts: Content["home"]["facts"]; text: Content["text"]["home"] }) {
  const colA = facts.items.filter((_, i) => i % 2 === 0);
  const colB = facts.items.filter((_, i) => i % 2 === 1);
  const order = facts.items.map((f) => f.v);
  const card = (f: { k: string; v: string }) => (
    <li key={f.v} data-rise className="relative -mt-px flex aspect-[4/5] flex-col justify-end overflow-hidden border border-line bg-paper p-5 md:p-6">
      <Emboss>{factIcon(f.v, order.indexOf(f.v))}</Emboss>
      <span className="relative text-base leading-snug text-ink md:text-lg">{f.v}</span>
    </li>
  );
  return (
    <section aria-label={text.figuresLabel} className="py-24 md:py-40">
      <div className="container-page grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-3 lg:col-start-2">
          <div className="lg:sticky lg:top-[38svh]">
            <p className="text-[1.25rem] leading-[1.25] tracking-[-0.01em] text-navy-ink md:text-[1.5rem]">{facts.body}</p>
            <Link href={localePath(locale, facts.link.href)} className="link-u mt-6 inline-block text-[0.875rem] font-medium text-navy-ink">
              {facts.link.label}
            </Link>
          </div>
        </div>
        <Rise className="grid grid-cols-2 lg:col-span-5 lg:col-start-6">
          <ul className="flex flex-col">{colA.map(card)}</ul>
          <ul className="-ml-px flex flex-col justify-center">{colB.map(card)}</ul>
        </Rise>
      </div>
    </section>
  );
}

/**
 * Why work with us (Tresmares "grid numbers — vertical"): sticky label and heading on the left,
 * two staggered columns of outlined cards on the right, each with a small line icon (no
 * decorative numbering, 16 Dec review), the benefit title and a short line of detail.
 */
export function WhyGrid({ label, title, items }: { label: string; title: string; items: { title: string; body: string }[] }) {
  const cards = items.map((it, i) => ({ ...it, icon: whyIcon(it.title, i) }));
  const card = (c: (typeof cards)[number]) => (
    <li key={c.title} data-rise className="relative -mt-px flex min-h-[11rem] flex-col justify-end gap-8 overflow-hidden border border-line bg-white p-5 md:min-h-[15rem] md:p-6">
      <Emboss>{c.icon}</Emboss>
      <div className="relative">
        <h3 className="text-base leading-snug font-medium text-ink md:text-lg">{c.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
      </div>
    </li>
  );
  return (
    <Frame id="why" labelledBy="why-title">
      <div className="grid gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:col-start-1">
          <div className="lg:sticky lg:top-[24svh]">
            <p className="label flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
              {label}
            </p>
            <h2 id="why-title" className="heading-hero mt-5 text-balance text-[#111]">{title}</h2>
          </div>
        </div>
        <Rise className="lg:col-span-6 lg:col-start-7">
          <ul className="grid grid-cols-1 md:hidden">{cards.map(card)}</ul>
          <div className="hidden grid-cols-2 md:grid">
            <ul className="flex flex-col">{cards.filter((_, i) => i % 2 === 0).map(card)}</ul>
            <ul className="-ml-px flex flex-col justify-center">{cards.filter((_, i) => i % 2 === 1).map(card)}</ul>
          </div>
        </Rise>
      </div>
    </Frame>
  );
}

/**
 * Network (Tresmares "map"): centred heading with accent words, a large ring of square photo
 * cards that turns once as the section scrolls past (only the top card's caption shows, sliding
 * in from the right), a centred paragraph inside the ring, and a halftone dot map with pulsing
 * location markers that show a tooltip on hover or tap.
 */
export function NetworkWheel({ network, text }: { network: Content["home"]["network"]; text: Content["text"]["home"] }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const n = network.items.length;
  const step = 360 / n;

  useGSAP(
    () => {
      const names = gsap.utils.toArray<HTMLElement>("[data-name]");
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-ring]", start: "top bottom", end: "bottom top", scrub: prefersReducedMotion() ? false : true } });
      tl.fromTo(names.slice(0, -1), { opacity: 1, xPercent: 0 }, { opacity: 0, xPercent: -20, duration: 0.5, stagger: 1 }, 0);
      tl.fromTo(names.slice(1), { opacity: 0, xPercent: 20 }, { opacity: 1, xPercent: 0, duration: 0.5, stagger: 1 }, 0.5);
      tl.to("[data-circle]", { rotate: -360 + step, duration: tl.totalDuration() }, 0);
    },
    { scope: root },
  );

  return (
    <div className="border-b border-[#e8e6e3] bg-white">
    <div className="mx-auto w-full max-w-[1180px] [container-type:inline-size]">
    <section ref={root} aria-labelledby="network-title" className="relative overflow-hidden bg-white pt-[20cqw] pb-[10cqw]">
      <div className="container-page text-center">
        <p className="label">{network.label}</p>
        <h2 id="network-title" className="mx-auto mt-6 max-w-[22ch] heading-hero text-[#111]">
          {network.title[0]}
          <span className="text-green-deep">{network.title[1]}</span>
          {network.title[2]}
        </h2>
      </div>

      <div className="container-page mt-10 md:hidden">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6">
          {network.items.map((it) => (
            <li key={it.name} className="min-w-0">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-mist">
                <Image src={it.src} alt="" fill sizes="50vw" quality={90} className="object-cover" />
              </div>
              <p className="mt-3 text-sm leading-snug font-medium text-ink">{it.name}</p>
            </li>
          ))}
        </ul>
        <p className="my-10 text-base leading-relaxed text-ink">{network.body}</p>
      </div>
      <div data-ring className="relative mx-auto hidden h-[max(44cqw,26rem)] w-full overflow-hidden pt-[12.5cqw] md:block">
        <div data-circle className="relative mx-auto aspect-square w-[max(90cqw,44rem)]">
          {network.items.map((it, i) => (
            <div
              key={it.name}
              className="absolute top-1/2 left-1/2 w-[max(10cqw,6rem)] origin-top-left"
              style={{ transform: `rotate(${i * step - 96}deg) translate(calc(max(45cqw, 22rem) + max(5cqw, 3rem))) rotate(96deg)` }}
            >
              <div className="relative aspect-square w-full overflow-hidden bg-mist">
                <Image src={it.src} alt="" fill sizes="(min-width: 960px) 10vw, 96px" quality={90} className="object-cover" />
              </div>
              <p data-name className="mt-[1.667cqw] text-center text-[clamp(0.875rem,0.5rem+1cqw,1.5rem)] font-medium whitespace-nowrap text-ink">
                {it.name}
              </p>
            </div>
          ))}
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[-20cqw] h-[49cqw] bg-[linear-gradient(180deg,rgba(255,255,255,0)_29.56%,#fff_58.5%)]" />
        <p className="absolute top-[31.25cqw] left-1/2 w-[min(40cqw,34rem)] min-w-[18rem] -translate-x-1/2 text-center text-[1rem] leading-snug text-ink md:text-[1.25rem]">{network.body}</p>
      </div>

      <div className="relative mx-auto aspect-[2400/1120] w-full max-w-none">
        <Image src="/images/europe-dots.svg" alt={text.mapAlt} fill unoptimized className="object-contain" />
        {network.locations.map((loc, i) => (
          <div key={loc.name} className="absolute" style={{ left: loc.left, top: loc.top }}>
            <button
              type="button"
              aria-label={`${loc.title}, ${loc.name}`}
              aria-expanded={open === i}
              onMouseEnter={() => setOpen(i)}
              onMouseLeave={() => setOpen(null)}
              onClick={() => setOpen(open === i ? null : i)}
              className="relative -ml-[0.42cqw] -mt-[0.42cqw] block h-[max(0.833cqw,10px)] w-[max(0.833cqw,10px)] rounded-full bg-green-deep"
            >
              <span aria-hidden className="absolute top-1/2 left-1/2 h-[max(2.5cqw,28px)] w-[max(2.5cqw,28px)] -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-green/40" />
            </button>
            <div
              role="tooltip"
              className={`absolute bottom-[calc(100%+1rem)] left-1/2 w-[max(13.3cqw,13rem)] -translate-x-1/2 rounded-xl border border-line bg-white p-[max(1.667cqw,1rem)] text-left shadow-[0_2.2cqw_0.8cqw_-1.7cqw_rgba(0,0,0,0.04)] transition-all duration-500 ${
                open === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
              }`}
            >
              <p className="font-serif text-lg text-navy">{loc.title}</p>
              <p className="mt-1 text-xs text-muted">{loc.name}</p>
              <p className="mt-2 text-sm leading-snug text-ink">{loc.text}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
    </div>
    </div>
  );
}

/**
 * Team (Tresmares "teams"): pale band with a centred statement that fills in, then an
 * centred row of tall portrait cards. Hover deepens the card's gradient and reveals the
 * role and name at the top.
 */
export function PeopleRow({ people }: { people: Content["home"]["people"] }) {
  return (
    <section id="team" aria-labelledby="people-statement" className="scroll-mt-20 bg-paper pt-[13.333vw] pb-[0.417vw]">
      <div className="container-page text-center">
        <FillText as="h2" id="people-statement" className="mx-auto max-w-[24ch] font-serif text-[clamp(2rem,1rem+2.9vw,3.6rem)] leading-[1.05] font-medium tracking-[-0.02em] text-navy">
          {people.statement}
        </FillText>
        <span aria-hidden className="mx-auto mt-[4vw] block h-1.5 w-1.5 rounded-full bg-green" />

      </div>

      <div className="mt-[3vw] px-[0.417vw]">
        <Rise>
          <ul className="flex flex-wrap justify-center gap-[0.417vw]">
            {people.members.map((m) => (
              <li key={m.src} data-rise className="group relative w-[min(77.5vw,20rem)] shrink-0 overflow-hidden bg-[#ececec] select-none lg:w-[23vw]">
                <div aria-hidden className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(222,222,222,0.85),rgba(243,243,243,0)_45%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {/* Role and name: always shown on touch screens, revealed on hover on desktop. */}
                <div className="relative z-[2] flex min-h-32 flex-col items-center justify-center bg-paper px-4 py-5 text-center transition-opacity duration-500 lg:h-[13.917vw] lg:min-h-0 lg:justify-end lg:bg-transparent lg:p-[2.5vw] lg:opacity-0 lg:group-hover:opacity-100">
                  <p className="text-[0.8125rem] text-ink/70">{m.role}</p>
                  <p className="mt-2 font-serif text-[1.4rem] leading-tight text-ink transition-transform duration-[1.2s] ease-[var(--ease-calm)] lg:mt-[0.625vw] lg:translate-y-[10%] lg:group-hover:translate-y-0">{m.name}</p>
                </div>
                <div className="relative h-[min(90vw,24rem)] lg:static lg:h-[25vw]">
                  {/* Serve the lossless native portrait: avoid a small responsive derivative being
                      enlarged by object-cover in these tall cards. */}
                  <Image src={m.src} alt={m.alt ?? `Portrait placeholder: ${m.role}`} fill unoptimized className="pointer-events-none object-cover object-bottom" />
                </div>
              </li>
            ))}
          </ul>
        </Rise>
      </div>
    </section>
  );
}

/** A line icon per benefit, chosen by its title (falls back by position if the wording changes). */
function whyIcon(title: string, i: number) {
  const icons = {
    // Experienced leadership: a summit with a flag
    lead: (
      <>
        <path d="M2.5 20 9 9l3.5 5.5L15 11l6.5 9z" />
        <path d="M9 9V3.5l4 1.5-4 1.5" />
      </>
    ),
    // Understanding of client needs: two overlapping circles (shared view)
    listen: (
      <>
        <circle cx="9" cy="12" r="6" />
        <circle cx="15" cy="12" r="6" />
      </>
    ),
    // Access to relevant partners: a hub joined to four partners
    partners: (
      <>
        <circle cx="12" cy="12" r="2.5" />
        <circle cx="4.5" cy="4.5" r="1.8" />
        <circle cx="19.5" cy="4.5" r="1.8" />
        <circle cx="4.5" cy="19.5" r="1.8" />
        <circle cx="19.5" cy="19.5" r="1.8" />
        <path d="m6 6 4.2 4.2M18 6l-4.2 4.2M6 18l4.2-4.2M18 18l-4.2-4.2" />
      </>
    ),
    // Practical support throughout: a lifebuoy
    support: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path d="m5.6 5.6 3.6 3.6M18.4 5.6l-3.6 3.6M5.6 18.4l3.6-3.6M18.4 18.4l-3.6-3.6" />
      </>
    ),
    // Transparent scope and fees: a magnifying glass
    scope: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5" />
      </>
    ),
  };
  const t = title.toLowerCase();
  const key = t.includes("leader") ? "lead" : t.includes("understand") || t.includes("need") ? "listen" : t.includes("partner") ? "partners" : t.includes("support") ? "support" : t.includes("scope") || t.includes("fee") ? "scope" : (["lead", "listen", "partners", "support", "scope"] as const)[i % 5];
  return icons[key as keyof typeof icons];
}

/** A large line symbol in the card's own colour, raised by light and shadow, half off the top-right corner. */
function Emboss({ children }: { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute -top-[2.75rem] -right-[2.75rem] h-[10rem] w-[10rem] text-white [filter:drop-shadow(-1px_-1px_1px_rgba(255,255,255,0.95))_drop-shadow(2px_2px_2px_rgba(20,32,54,0.2))] md:-top-[3.75rem] md:-right-[3.75rem] md:h-[14rem] md:w-[14rem]"
    >
      {children}
    </svg>
  );
}

/** A symbol per About-page fact, chosen by its wording (falls back by position). */
function factIcon(text: string, i: number) {
  const icons = {
    // Point of contact: a single person
    contact: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.8-3.6 3.6-6 7-6s6.2 2.4 7 6" />
      </>
    ),
    // Enquiry steps: a staircase
    steps: <path d="M3 20h5v-5h5v-5h5V5h3" />,
    // Areas of activity: four tiles
    areas: (
      <>
        <rect x="4" y="4" width="7" height="7" />
        <rect x="13" y="4" width="7" height="7" />
        <rect x="4" y="13" width="7" height="7" />
        <rect x="13" y="13" width="7" height="7" />
      </>
    ),
    // Consulting service areas: a compass
    consulting: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5z" />
      </>
    ),
  };
  const t = text.toLowerCase();
  const key = t.includes("contact") ? "contact" : t.includes("step") ? "steps" : t.includes("consult") ? "consulting" : t.includes("area") ? "areas" : (["contact", "steps", "areas", "consulting"] as const)[i % 4];
  return icons[key as keyof typeof icons];
}
