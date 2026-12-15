import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { SplitLines } from "@/components/motion/Text";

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
export function CatalogueHero({ c, locale, kicker, title, lead, current }: { c: Content; locale: Locale; kicker?: string; title: string; lead?: string; current: string }) {
  return (
    <header className="px-5 pt-[calc(4.5rem+7vw)] pb-10 text-navy md:px-[2.4vw] md:pb-14">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-8">
          {kicker && <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />{kicker}</p>}
          <SplitLines as="h1" className="mt-6 text-[clamp(2.5rem,1rem+5.4vw,6rem)] leading-[0.95] font-normal tracking-[-0.045em]">{title}</SplitLines>
        </div>
        {lead && <p className="max-w-[28rem] self-end text-[1.0625rem] leading-relaxed text-navy/80 lg:col-span-4">{lead}</p>}
      </div>
      <div className="mt-12 md:mt-16"><CatalogueTabs c={c} locale={locale} current={current} /></div>
    </header>
  );
}
