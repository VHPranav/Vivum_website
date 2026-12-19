import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { pagesOf, withPrices, type CataloguePage } from "@/lib/catalogue";
import { CatalogueHero } from "./CatalogueHero";
import { Frame, FrameHead } from "@/components/home/Frame";
import { Inline } from "./Inline";
import { ModernBlocks, ModernBlock } from "./ModernBlocks";
import { ServiceExplorer, type ServiceItem } from "./ServiceExplorer";
import { explorable, splitBlocks } from "./sections";

/** Catalogue page in the editorial look, used for EU projects, Marketing, GDPR and the price list. */
export function ModernPageView({ c, locale, page, categoryId, currentNav, enquiry, after }: {
  c: Content; locale: Locale; page: CataloguePage; categoryId: string; currentNav: string; enquiry: React.ReactNode; after?: React.ReactNode;
}) {
  const kicker = page.blocks.find((b) => b.type === "kicker")?.text;
  const lead = page.blocks.find((b) => b.type === "lead")?.text;
  const serviceIntro = c.text.catalogue.serviceIntros.find(({ id }) => id === page.slug && id === categoryId);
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
    <div className="service-page bg-white">
      <CatalogueHero c={c} locale={locale} kicker={kicker} title={page.title} lead={serviceIntro?.offer ?? lead} current={currentNav} enquiryLabel={serviceIntro?.enquiryLabel} />
      {serviceIntro && (
        <Frame labelledBy="catalogue-audience-title">
          <FrameHead id="catalogue-audience-title" title={c.text.areaEnquiry.audience} body={serviceIntro.audience} />
        </Frame>
      )}
      <Frame>
        <div className="px-5 py-12 md:px-8 md:py-16">
        {serviceIntro && categoryId === "data-protection" && lead && (
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-[#444]"><Inline text={lead} /></p>
        )}
        {asExplorer ? (
          <>
            {intro.length > 0 && <ModernBlocks blocks={intro} c={c} skipSections />}
            <ServiceExplorer items={items} labels={{ services: c.text.catalogue.services, enquire: c.text.catalogue.enquireAbout, next: c.text.catalogue.nextService }} />
            {asides.length > 0 && <div className="mt-10 space-y-6">{asides.map((b, i) => <ModernBlock key={i} b={b} t={t} />)}</div>}
          </>
        ) : (
          <ModernBlocks blocks={page.blocks} c={c} />
        )}
        </div>
      </Frame>
      {siblings.length > 0 && (
        <Frame labelledBy="more">
          <FrameHead id="more" title={`${c.text.catalogue.moreIn} ${category?.name ?? ""}`} />
          <ul className="grid border-t border-[#e8e6e3] sm:grid-cols-2">
            {siblings.map((p, i) => (
              <li key={p.slug} className={`border-[#e8e6e3] max-sm:border-b ${i % 2 === 1 ? "sm:border-l" : ""}`}>
                <Link href={localePath(locale, p.slug === category?.id ? category.path : `${category?.path}/${p.slug}`)} className="group flex min-h-[8rem] items-end justify-between gap-6 px-5 py-8 transition-colors hover:bg-neutral-50 md:px-8">
                  <span className="block text-xl leading-tight font-medium">{p.title}</span>
                  <Arrow className="h-3 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Frame>
      )}
      {after}
      {enquiry}
    </div>
  );
}
