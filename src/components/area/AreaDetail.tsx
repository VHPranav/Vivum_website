"use client";

import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { AreaPage } from "@/content/en/areas";
import { Hero } from "@/components/home/Hero";
import type { Content } from "@/content";
import { Frame, FrameHead } from "@/components/home/Frame";
import { reviewMode } from "@/lib/site";

type Other = { id: string; href: string; title: [string, string]; lede: string; facts: AreaPage["facts"] };
const line = "border-[#e8e6e3]";

/**
 * Area page after the Tresmares Capital solution pages:
 * Hero → audience gallery → service details → other areas.
 */
export function AreaDetail({ page, others, locale, audienceLabel, otherLabel, ui, afterHero, children }: { page: AreaPage; others: Other[]; locale: Locale; ui: Content["ui"]; audienceLabel: string; otherLabel: string; afterHero?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <>
      <AreaHero page={page} image={page.gallery.images[0]} locale={locale} ui={ui} />
      <Gallery images={page.gallery.images} heading={audienceLabel} text={page.intro.audience} />
      {page.commercial && (reviewMode || !page.commercial.draft) && <Commercial data={page.commercial} />}
      {afterHero}
      {page.table && <Table table={page.table} cta={page.cta} locale={locale} />}
      {children}
      <OtherAreas others={others} locale={locale} label={otherLabel} />
    </>
  );
}

function Facts({ facts }: { facts: AreaPage["facts"] }) {
  return (
    <dl className={`grid grid-cols-2 border-t sm:grid-cols-3 lg:flex ${line}`}>
      {facts.map((f) => (
        <div key={f.k} className={`flex flex-col items-center justify-center px-4 py-8 text-center ${line} border-b border-l last:border-r max-lg:nth-[2n]:border-r lg:flex-1 lg:border-b-0 max-lg:last:odd:col-span-2`}>
          <dt className="text-[0.75rem] font-medium text-[#666]">{f.k}</dt>
          <dd className="mt-1.5 max-w-[18ch] text-sm leading-snug font-medium text-[#111]">{f.v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Opening: the same landscape-and-clouds hero as the homepage and About, at 75% of the screen height. */
function AreaHero({ page, image, locale, ui }: { page: AreaPage; image: string; locale: Locale; ui: Content["ui"] }) {
  return (
    <>
      <Hero
        locale={locale}
        hero={{ h1: page.title.join(" "), lines: page.title.map((text) => ({ text })), lede: page.intro.offer, primary: { label: page.intro.enquiryLabel, href: "#enquiry" } }}
        ui={ui}
        image={image}
        wash
        short
        wideLede
      />
      <Frame labelledBy="hero-title">
        <p className="mx-auto max-w-[44rem] px-5 py-12 text-center text-base leading-relaxed text-[#111] md:px-8 md:py-16 lg:text-lg">{page.intro.audience}</p>
        <Facts facts={page.facts.filter(({ k }) => k !== "For")} />
      </Frame>
    </>
  );
}

/** Industries, profiles, benefits and VIVUM's role. Draft (placeholder) content is labelled and only shown on the review site. */
function Commercial({ data }: { data: NonNullable<AreaPage["commercial"]> }) {
  return (
    <Frame labelledBy="area-commercial-title">
      <FrameHead id="area-commercial-title" title={data.heading} body={data.intro} />
      {data.draft && (
        <p className={`border-t px-5 py-3 text-center text-xs text-[#666] md:px-8 ${line}`}>Draft content for review. Industries, profiles and benefits are to be confirmed with the recruitment partner.</p>
      )}
      <div className={`grid border-t md:grid-cols-3 ${line}`}>
        {data.lists.map((list, i) => (
          <div key={list.title} className={`px-5 py-10 md:px-8 ${line} max-md:border-b ${i ? "md:border-l" : ""}`}>
            <h3 className="text-lg leading-snug font-medium">{list.title}</h3>
            <ul className="mt-5 space-y-3 text-[0.9375rem] leading-snug text-[#444]">
              {list.items.map((item) => (
                <li key={item} className="flex gap-3"><span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-black" />{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={`border-t px-5 py-12 text-center md:px-8 ${line}`}>
        <h3 className="text-sm text-[#666]">{data.role.title}</h3>
        <p className="mx-auto mt-4 max-w-[40rem] text-lg leading-snug font-medium text-[#111]">{data.role.body}</p>
      </div>
    </Frame>
  );
}

/** Audience: heading and text, then two large photos side by side. */
function Gallery({ images, heading, text }: { images: AreaPage["gallery"]["images"]; heading: string; text: string }) {
  return (
    <Frame labelledBy="area-audience-title">
      <FrameHead id="area-audience-title" title={heading} body={text} />
      <ul className={`grid border-t sm:grid-cols-2 ${line}`}>
        {images.slice(1, 3).map((src, i) => (
          <li key={src} className={`relative aspect-[4/3] w-full overflow-hidden ${line} max-sm:border-b ${i ? "sm:border-l" : ""}`}>
            <Image src={src} alt="" fill sizes="(min-width: 1180px) 590px, (min-width: 640px) 50vw, 100vw" quality={90} className="object-cover" />
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Table({ table, cta, locale }: { table: NonNullable<AreaPage["table"]>; cta: AreaPage["cta"]; locale: Locale }) {
  return (
    <Frame labelledBy="area-table-title">
      <FrameHead id="area-table-title" title={`${table.heading[0]} ${table.heading[1]}`} body={table.intro} />
      <div className={`border-t ${line}`}>
        <div className={`hidden grid-cols-12 border-b px-8 py-3 text-[0.75rem] text-[#666] md:grid ${line}`}>
          <span className="col-span-5">{table.columns[0]}</span>
          <span className="col-span-3">{table.columns[1]}</span>
          <span className="col-span-2">{table.columns[2]}</span>
          <span className="col-span-2 text-right">{table.columns[3]}</span>
        </div>
        {table.groups.map((g) => (
          <div key={g.name} className={`grid grid-cols-1 gap-4 border-b px-5 py-8 md:grid-cols-12 md:px-8 md:py-10 ${line}`}>
            <h3 className="text-xl leading-tight font-medium text-[#111] md:col-span-5 md:max-w-[16ch]">{g.name}</h3>
            <ul className="space-y-3 md:col-span-7">
              {g.rows.map((r, i) => (
                <li key={i} className="grid grid-cols-7 gap-4 text-[0.8125rem] leading-snug text-[#111]">
                  <span className="col-span-4 md:col-span-3">{r[0]}</span>
                  <span className="hidden text-[#666] md:col-span-2 md:block">{r[1]}</span>
                  <span className="col-span-3 text-right md:col-span-2">{r[2]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-6 px-5 py-8 md:px-8">
        {table.note ? <p className="max-w-md text-[0.75rem] text-[#666]">{table.note}</p> : <span />}
        <Link href={cta.href.startsWith("#") ? cta.href : localePath(locale, cta.href)} className="inline-flex min-h-11 items-center rounded-full bg-black px-7 text-[0.825rem] font-medium text-white transition-colors hover:bg-[#333]">
          {cta.label}
        </Link>
      </div>
    </Frame>
  );
}

/** The other business areas: one framed cell each with its name, a line about it and its key facts. */
function OtherAreas({ others, locale, label }: { others: Other[]; locale: Locale; label: string }) {
  return (
    <Frame labelledBy="other-areas">
      <FrameHead id="other-areas" title={label} />
      <ul className={`grid border-t md:grid-cols-3 ${line}`}>
        {others.map((o) => (
          <li key={o.id} className={`flex ${line} max-md:border-b md:border-l md:first:border-l-0`}>
            <Link href={localePath(locale, o.href)} className="group flex w-full flex-col px-5 py-8 transition-colors duration-300 hover:bg-neutral-50 md:px-6 md:py-10">
              <h3 className="text-xl leading-tight font-medium text-[#111]">{o.title[0]} {o.title[1]}</h3>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-[#666]">{o.lede}</p>
              <span className="link-u mt-auto inline-block self-start pt-6 text-sm font-medium text-[#111]">Explore</span>
            </Link>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
