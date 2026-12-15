import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { pagesOf, withPrices, type CataloguePage } from "@/lib/catalogue";
import { CatalogueHero } from "./CatalogueHero";
import { ModernBlocks, ModernBlock } from "./ModernBlocks";
import { ServiceExplorer, type ServiceItem } from "./ServiceExplorer";
import { explorable, splitBlocks } from "./sections";

/** Catalogue page in the editorial look, used for EU projects, Marketing, GDPR and the price list. */
export function ModernPageView({ c, locale, page, categoryId, currentNav, enquiry, after }: {
  c: Content; locale: Locale; page: CataloguePage; categoryId: string; currentNav: string; enquiry: React.ReactNode; after?: React.ReactNode;
}) {
  const kicker = page.blocks.find((b) => b.type === "kicker")?.text;
  const lead = page.blocks.find((b) => b.type === "lead")?.text;
  const category = c.catalogue.categories.find((x) => x.id === categoryId);
  const siblings = category ? pagesOf(c, category.id).filter((p) => p.slug !== page.slug) : [];
  const t = (s: string) => withPrices(s, c);
  const { intro, sections } = splitBlocks(page.blocks);
  const asExplorer = explorable(sections);
  const items: ServiceItem[] = asExplorer
    ? sections.map((s) => ({
        n: s.n,
        title: s.title,
        paras: s.blocks.filter((b) => b.type === "p").map((b) => t(b.text ?? "")),
        bullets: s.blocks.filter((b) => b.type === "bullets").flatMap((b) => (b.items ?? []).map(t)),
      }))
    : [];
  const asides = asExplorer ? sections.flatMap((s) => s.blocks.filter((b) => b.type === "callout" || b.type === "note")) : [];
  return (
    <div className="bg-white">
      <CatalogueHero c={c} locale={locale} kicker={kicker} title={page.title} lead={lead} current={currentNav} />
      <div className="px-5 pb-14 md:px-[2.4vw] md:pb-[5vw]">
        {asExplorer ? (
          <>
            {intro.length > 0 && <ModernBlocks blocks={intro} c={c} skipSections />}
            <ServiceExplorer items={items} labels={{ services: c.text.catalogue.services, enquire: c.text.catalogue.enquireAbout, next: c.text.catalogue.nextService }} />
            {asides.length > 0 && <div className="mt-10 space-y-6">{asides.map((b, i) => <ModernBlock key={i} b={b} t={t} />)}</div>}
          </>
        ) : (
          <ModernBlocks blocks={page.blocks} c={c} />
        )}
        {siblings.length > 0 && (
          <section aria-labelledby="more" className="mt-16 md:mt-24">
            <h2 id="more" className="text-[0.675rem] font-medium tracking-[0.02em] text-navy/50 uppercase">{c.text.catalogue.moreIn} {category?.name}</h2>
            <ul className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-2">
              {siblings.map((p, k) => (
                <li key={p.slug} className="bg-white">
                  <Link href={localePath(locale, p.slug === category?.id ? category.path : `${category?.path}/${p.slug}`)} className="group flex min-h-[9rem] items-end justify-between gap-6 p-6 text-navy transition-colors hover:bg-navy hover:text-white md:p-8">
                    <span>
                      <span className="block text-[0.675rem] font-medium tracking-[0.02em] uppercase opacity-60">{String(k + 1).padStart(2, "0")}</span>
                      <span className="mt-3 block text-[1.375rem] leading-tight tracking-[-0.02em]">{p.title}</span>
                    </span>
                    <Arrow className="h-3 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      {after}
      {enquiry}
    </div>
  );
}
