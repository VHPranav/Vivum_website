import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { ContactSection } from "@/components/forms/ContactSection";
import { Blocks } from "./Blocks";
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
    <ContactSection
      c={c}
      locale={locale}
      kind={consulting ? "consulting" : "general"}
      defaultService={consulting ? undefined : interest}
      defaultCategory={consulting ? interest : undefined}
      head={{ label, title: c.text.catalogue.enquiryTitle, lede: c.text.catalogue.enquiryLede }}
      submitLabel={c.text.catalogue.enquirySubmit}
    />
  );
}

/** A catalogue content page: header, content blocks, sibling pages and the enquiry link. */
export function CataloguePageView({
  c, locale, page, categoryId, currentNav, enquiry,
}: { c: Content; locale: Locale; page: CataloguePage; categoryId: string; currentNav: string; enquiry: React.ReactNode }) {
  const kicker = page.blocks.find((b) => b.type === "kicker")?.text;
  const lead = page.blocks.find((b) => b.type === "lead")?.text;
  const category = c.catalogue.categories.find((x) => x.id === categoryId);
  const siblings = category ? pagesOf(c, category.id).filter((p) => p.slug !== page.slug) : [];
  return (
    <div className="bg-white">
      <header className="bg-[#f1f1f1] pt-[calc(4.5rem+8vw)] pb-12 md:pb-16">
        <div className="container-page">
          {kicker && <p className="label">{kicker}</p>}
          <h1 className="display-l mt-4 max-w-4xl text-navy">{page.title}</h1>
          {lead && <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">{lead}</p>}
        </div>
      </header>
      <CategoryNav c={c} locale={locale} current={currentNav} />
      <div className="container-page py-14 md:py-20">
        <Blocks blocks={page.blocks} c={c} />
        {siblings.length > 0 && (
          <section aria-labelledby="more" className="mt-20">
            <h2 id="more" className="display-m text-navy">{c.text.catalogue.moreIn} {category?.name}</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {siblings.map((p) => (
                <li key={p.slug}>
                  <Link href={localePath(locale, p.slug === category?.id ? category.path : `${category?.path}/${p.slug}`)} className="group flex items-center justify-between gap-4 rounded-xl border border-line p-5 text-navy hover:border-navy">
                    <span className="font-medium">{p.title}</span>
                    <Arrow className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      {enquiry}
    </div>
  );
}
