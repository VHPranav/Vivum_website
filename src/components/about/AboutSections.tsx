import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Frame, FrameHead } from "@/components/home/Frame";

type A = Content["about"];
const line = "border-[#e8e6e3]";

const iconProps = { viewBox: "0 0 64 64", fill: "none", stroke: "#111", strokeWidth: 1, strokeLinejoin: "round", strokeLinecap: "round", "aria-hidden": true, className: "h-16 w-16" } as const;
const dots = { stroke: "#9a9a9a", strokeDasharray: "1 3" } as const;
const tint = "#f4f4f4";

/** Line icons for the company figures: one contact point, three steps, four areas, five service areas. */
const factIcons = [
  // One point of contact: a centre with four lines out to the areas.
  <svg key="1" {...iconProps}>
    <path d="M32 8v48M8 32h48" {...dots} />
    <circle cx="32" cy="32" r="11" fill={tint} />
    <circle cx="32" cy="32" r="3.5" fill="#111" />
    <circle cx="32" cy="10" r="2.5" /><circle cx="32" cy="54" r="2.5" /><circle cx="10" cy="32" r="2.5" /><circle cx="54" cy="32" r="2.5" />
  </svg>,
  // Three enquiry steps: a staircase.
  <svg key="3" {...iconProps}>
    <path d="M8 52h48" {...dots} />
    <path d="M10 52V40h12v12M22 52V28h12v24M34 52V16h12v36" />
    <path d="M22 40h0M34 28h0" />
    <path d="M10 40h12v12H10Z" fill={tint} />
  </svg>,
  // Four areas: a grid of four squares, one highlighted.
  <svg key="4" {...iconProps}>
    <path d="M32 8v48M8 32h48" {...dots} />
    <rect x="12" y="12" width="17" height="17" fill={tint} /><rect x="35" y="12" width="17" height="17" />
    <rect x="12" y="35" width="17" height="17" /><rect x="35" y="35" width="17" height="17" />
  </svg>,
  // Five consulting service areas: five stacked layers.
  <svg key="5" {...iconProps}>
    <path d="M32 6v52" {...dots} />
    {[44, 37, 30, 23, 16].map((y, i) => (
      <path key={y} d={`M32 ${y + 6} L52 ${y} L32 ${y - 6} L12 ${y} Z`} fill={i === 4 ? tint : "#fff"} />
    ))}
  </svg>,
];

/** Company figures: an icon with a caption under it, centred in each cell, separated by thin lines. */
export function FactsRow({ items, label }: { items: readonly { k: string; v: string }[]; label: string }) {
  return (
    <Frame labelledBy="facts-label">
      <h2 id="facts-label" className="sr-only">{label}</h2>
      <ul className={`grid grid-cols-2 lg:grid-cols-4 ${line}`}>
        {items.map((f, i) => (
          <li key={f.v} className={`flex flex-col items-center gap-8 px-5 py-10 text-center md:px-8 md:py-12 ${line} max-lg:border-b ${i % 2 === 1 ? "max-lg:border-l" : ""} lg:border-l lg:first:border-l-0`}>
            {factIcons[i % factIcons.length]}
            <span className="max-w-[22ch] text-sm leading-relaxed text-[#666]">{f.v}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/** The team: portrait cards with name and role under each, in the same framed grid as the homepage. */
export function TeamGrid({ title, body, members }: { title: string; body: string; members: readonly { name: string; role: string; src: string; alt?: string }[] }) {
  return (
    <Frame id="team" labelledBy="team-title">
      <FrameHead id="team-title" title={title} body={body} />
      <ul className={`grid border-t sm:grid-cols-2 lg:grid-cols-3 ${line}`}>
        {members.map((m) => (
          <li key={m.src} className={`flex flex-col ${line} max-lg:border-b sm:max-lg:even:border-l lg:border-l lg:first:border-l-0`}>
            <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-[#f4f4f4]">
              <Image src={m.src} alt={m.alt ?? m.name} fill sizes="(min-width: 1180px) 393px, (min-width: 640px) 50vw, 100vw" quality={90} className="object-cover object-center" />
            </div>
            <div className="px-5 py-6 md:px-6">
              <h3 className="text-[1rem] leading-snug font-medium text-[#111]">{m.name}</h3>
              <p className="mt-1 text-sm text-[#666]">{m.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/** Values: one framed card per value, image on top, as in the homepage service grid. */
export function ValuesGrid({ values }: { values: A["values"] }) {
  return (
    <Frame id="values" labelledBy="values-title">
      <FrameHead id="values-title" title={values.label} />
      <ul className={`grid border-t sm:grid-cols-2 lg:grid-cols-6 ${line}`}>
        {values.items.map((v, i) => (
          <li key={v.name} className={`flex flex-col ${line} border-b sm:even:border-l lg:col-span-2 lg:border-l lg:border-b-0 ${i < 3 ? "lg:border-b" : ""} ${i === 0 ? "lg:border-l-0" : ""} ${i === 3 ? "lg:col-start-2" : ""} ${i === 4 ? "lg:border-r" : ""}`}>
            <div className="relative h-[11rem] w-full shrink-0 overflow-hidden sm:h-[12rem]">
              <Image src={v.src} alt="" fill sizes="(min-width: 1180px) 393px, (min-width: 640px) 50vw, 100vw" quality={90} className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col px-5 pt-8 pb-7 md:px-6">
              <h3 className="text-[1rem] leading-snug font-medium text-[#111]">{v.name}</h3>
              <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-[#666]">{v.body}</p>
              <p className="mt-4 text-[0.8125rem] leading-snug text-[#999] italic">{v.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/** "Your partner in Montenegro": heading and lede, a wide picture, then image beside two paragraphs and a closing statement. */
export function PartnerBlock({ partner }: { partner: A["partner"] }) {
  return (
    <Frame id="partner" labelledBy="partner-title">
      <FrameHead id="partner-title" title={partner.title} body={partner.lede} />
      <div className={`relative aspect-[16/7] w-full border-t ${line}`}>
        <Image src={partner.image} alt="" fill sizes="(min-width: 1180px) 1180px, 100vw" quality={90} className="object-cover" />
      </div>
      <div className={`border-t px-5 py-10 text-center md:px-8 md:py-14 ${line}`}>
        <div className="mx-auto flex max-w-[44rem] flex-col gap-5 text-[0.9375rem] leading-relaxed text-[#111]">
          {partner.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <p className={`border-t px-5 py-12 text-center text-[1.5rem] leading-[1.25] font-medium tracking-[-0.02em] text-[#111] md:px-8 md:py-16 md:text-[2rem] ${line}`}>
        <span className="mx-auto block max-w-[34ch]">{partner.statement}</span>
      </p>
    </Frame>
  );
}

/** International network: markets in three columns, then the four pathways as linked cells. */
export function NetworkBlock({ network, pathwaysTitle, locale }: { network: A["network"]; pathwaysTitle: string; locale: Locale }) {
  return (
    <Frame id="international-network" labelledBy="international-network-title">
      <FrameHead id="international-network-title" title={network.title} body={network.intro} />
      <ul className={`grid border-t md:grid-cols-3 ${line}`}>
        {network.markets.map(({ name, description }) => (
          <li key={name} className={`px-5 py-8 text-center md:px-6 md:py-10 ${line} max-md:border-b md:border-l md:first:border-l-0`}>
            <h3 className="text-[1rem] leading-snug font-medium text-[#111]">{name}</h3>
            <p className="mx-auto mt-2 max-w-[38ch] text-sm leading-relaxed text-[#666]">{description}</p>
          </li>
        ))}
      </ul>
      <h3 className={`border-t px-5 pt-10 pb-6 text-center text-sm font-medium text-[#666] md:px-8 ${line}`}>{pathwaysTitle}</h3>
      <ul className={`grid border-t sm:grid-cols-2 ${line}`}>
        {network.pathways.map(({ name, href, description }, i) => (
          <li key={name} className={`${line} border-b sm:[&:nth-child(n+3)]:border-b-0 ${i % 2 === 1 ? "sm:border-l" : ""}`}>
            <Link href={localePath(locale, href)} className="group block px-5 py-8 text-center transition-colors duration-300 hover:bg-neutral-50 md:px-6 md:py-10">
              <h4 className="text-[1rem] leading-snug font-medium text-[#111]">
                <span className="link-u">{name}</span>
              </h4>
              <p className="mx-auto mt-2 max-w-[44ch] text-sm leading-relaxed text-[#666]">{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

const shapes = [
  <path key="a" d="M2 2h12l8 8v12H10L2 14Z" />,
  <path key="b" d="M2 2h10c0 6 10 6 10 12v8H12c0-6-10-6-10-12Z" />,
  <path key="c" d="M2 22a10 10 0 0 1 20 0h-6a4 4 0 0 0-8 0Z" />,
];

/** How we work: the statements as picture cards, then the three points of our way of working. */
export function HowWeWork({ title, scroll }: { title: string; scroll: A["scroll"] }) {
  return (
    <Frame id="how-we-work" labelledBy="how-title">
      <FrameHead id="how-title" title={title} body={scroll.intro} />
      <ul className={`grid border-t md:grid-cols-3 ${line}`}>
        {scroll.statements.map((s) => (
          <li key={s.text} className={`flex flex-col ${line} max-md:border-b md:border-l md:first:border-l-0`}>
            <div className="relative h-[11rem] w-full shrink-0 overflow-hidden sm:h-[12rem]">
              <Image src={s.src} alt="" fill sizes="(min-width: 1180px) 393px, (min-width: 768px) 33vw, 100vw" quality={90} className="object-cover" />
            </div>
            <h3 className="px-5 pt-8 pb-8 text-[1.125rem] leading-snug font-medium text-[#111] md:px-6">{s.text}</h3>
          </li>
        ))}
      </ul>
      <ul className={`grid border-t md:grid-cols-3 ${line}`}>
        {scroll.points.map((p, i) => (
          <li key={p} className={`flex flex-col gap-6 px-5 py-8 md:px-6 md:py-10 ${line} max-md:border-b md:border-l md:first:border-l-0`}>
            <svg viewBox="0 0 24 24" className="h-7 w-7 fill-[#111]" aria-hidden>
              {shapes[i % shapes.length]}
            </svg>
            <p className="max-w-[34ch] text-sm leading-relaxed text-[#111]">{p}</p>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
