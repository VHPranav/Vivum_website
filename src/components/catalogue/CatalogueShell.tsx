import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { ContactSection } from "@/components/forms/ContactSection";
import { Blocks } from "./Blocks";
import { Frame, FrameHead } from "@/components/home/Frame";
import { CatalogueHero } from "./CatalogueHero";
import { pagesOf, type CataloguePage } from "@/lib/catalogue";

/** Category switcher shown on every catalogue page. */
export function CategoryNav({ c, locale, current }: { c: Content; locale: Locale; current: string }) {
  const items = [
    ...c.catalogue.categories.map((x) => ({ id: x.id, href: x.path, label: x.navLabel })),
    { id: "ai-solutions", href: "/consulting/ai-solutions", label: c.text.catalogue.aiSolutions },
    { id: "pricing", href: "/consulting/pricing", label: c.text.catalogue.priceList },
  ];
  return (
    <nav aria-label={c.text.catalogue.categoriesLabel} className="border-b border-line bg-white">
      <ul className="container-page flex gap-x-6 gap-y-2 overflow-x-auto py-4 text-sm whitespace-nowrap">
        {items.map((it) => (
          <li key={it.id}>
            <Link href={localePath(locale, it.href)} aria-current={it.id === current ? "page" : undefined} className={it.id === current ? "font-semibold text-navy underline underline-offset-4" : "text-ink/70 hover:text-navy"}>
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Enquiry block at the foot of a catalogue page. Categories 02-04 use the general form with the area preselected. */
export function CatalogueEnquiry({ c, locale, interest, label, consulting = false }: { c: Content; locale: Locale; interest: string; label: string; consulting?: boolean }) {
  return (
    <Frame id="enquiry-frame">
    <ContactSection
      c={c}
      locale={locale}
      kind={consulting ? "consulting" : "general"}
      defaultService={consulting ? undefined : interest}
      defaultCategory={consulting ? interest : undefined}
      head={{ label, title: c.text.catalogue.enquiryTitle, lede: c.text.catalogue.enquiryLede }}
      submitLabel={c.text.catalogue.enquirySubmit}
    />
    </Frame>
  );
}

/** A catalogue content page: hero, category strip, content blocks, sibling pages and the enquiry form. */
export function CataloguePageView({
  c, locale, page, categoryId, currentNav, enquiry,
}: { c: Content; locale: Locale; page: CataloguePage; categoryId: string; currentNav: string; enquiry: React.ReactNode }) {
  const kicker = page.blocks.find((b) => b.type === "kicker")?.text;
  const lead = page.blocks.find((b) => b.type === "lead")?.text;
  const category = c.catalogue.categories.find((x) => x.id === categoryId);
  const siblings = category ? pagesOf(c, category.id).filter((p) => p.slug !== page.slug) : [];
  return (
    <div className="service-page bg-white">
      <CatalogueHero c={c} locale={locale} kicker={kicker} title={page.title} lead={lead} current={currentNav} />
      <Frame>
        <div className="px-5 py-12 md:px-8 md:py-16">
          <Blocks blocks={page.blocks} c={c} />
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
                  <Arrow className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </Frame>
      )}
      {enquiry}
    </div>
  );
}
