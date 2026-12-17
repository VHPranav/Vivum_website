import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { SplitLines } from "@/components/motion/Text";
import { EnquiryAnchor } from "@/components/forms/EnquiryAnchor";

/** The six catalogue destinations as one ruled strip; the current one is inverted. */
export function CatalogueTabs({ c, locale, current }: { c: Content; locale: Locale; current: string }) {
  const items = [
    ...c.catalogue.categories.map((x) => ({ id: x.id, n: x.segment, href: x.path, label: x.navLabel })),
    { id: "ai-solutions", n: "AI", href: "/consulting/ai-solutions", label: c.text.catalogue.aiSolutions },
    { id: "pricing", n: "€", href: "/consulting/pricing", label: c.text.catalogue.priceList },
  ];
  return (
    <nav aria-label={c.text.catalogue.categoriesLabel}>
      <ul className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        {items.map((it) => {
          const on = it.id === current;
          return (
            <li key={it.id} className="bg-white">
              <Link
                href={localePath(locale, it.href)}
                aria-current={on ? "page" : undefined}
                className={`flex h-full min-h-[6.5rem] flex-col justify-between gap-5 p-4 transition-colors md:p-5 ${on ? "bg-navy text-white" : "text-navy hover:bg-mist"}`}
              >
                <span className={`text-[0.675rem] font-medium tracking-[0.02em] uppercase ${on ? "text-white/70" : "text-navy/50"}`}>{it.n}</span>
                <span className="text-[0.9375rem] leading-snug font-medium">{it.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Editorial page opening: kicker, very large title, lead at the side, then the catalogue strip. */
export function CatalogueHero({ c, locale, kicker, title, lead, current, enquiryLabel }: { c: Content; locale: Locale; kicker?: string; title: string; lead?: string; current: string; enquiryLabel?: string }) {
  return (
    <header className={`px-5 text-navy md:px-[2.4vw] ${enquiryLabel ? "pt-[6rem] pb-8 md:pt-[clamp(7rem,10vw,10rem)] md:pb-12" : "pt-[calc(4.5rem+7vw)] pb-10 md:pb-14"}`}>
      <div className={`grid lg:grid-cols-12 lg:gap-x-10 ${enquiryLabel ? "gap-4 md:gap-6" : "gap-6"}`}>
        <div className="lg:col-span-8">
          {kicker && <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />{kicker}</p>}
          <SplitLines as="h1" className={`text-[clamp(2.5rem,1rem+5.4vw,6rem)] leading-[0.95] font-normal tracking-[-0.045em] ${enquiryLabel ? "mt-4 md:mt-6" : "mt-6"}`}>{title}</SplitLines>
        </div>
        {(lead || enquiryLabel) && <div className="max-w-[28rem] self-end lg:col-span-4">
          {lead && <p className="text-[1.0625rem] leading-relaxed text-navy/80">{lead}</p>}
          {enquiryLabel && (
            <EnquiryAnchor target="contact" className="mt-5 inline-flex min-h-12 items-center bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-green-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy">
              {enquiryLabel}
            </EnquiryAnchor>
          )}
        </div>}
      </div>
      {!enquiryLabel && <div className="mt-12 md:mt-16"><CatalogueTabs c={c} locale={locale} current={current} /></div>}
    </header>
  );
}
