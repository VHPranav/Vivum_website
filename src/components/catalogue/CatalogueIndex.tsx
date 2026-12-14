import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { pagesOf } from "@/lib/catalogue";

/** On /consulting: the whole Service Catalogue (this category's services, AI solutions, price list and the other categories). */
export function CatalogueIndex({ c, locale }: { c: Content; locale: Locale }) {
  const own = pagesOf(c, "business-transformation").filter((p) => p.slug !== "business-transformation");
  const others = c.catalogue.categories.filter((x) => x.id !== "business-transformation");
  const card = "group flex items-center justify-between gap-4 rounded-xl border border-line bg-white p-5 text-navy hover:border-navy";
  return (
    <section aria-labelledby="catalogue-title" className="container-page py-16 md:py-24">
      <h2 id="catalogue-title" className="display-m text-navy">{c.text.catalogue.categoriesLabel}</h2>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {own.map((p) => (
          <li key={p.slug}>
            <Link href={localePath(locale, `/consulting/${p.slug}`)} className={card}><span className="font-medium">{p.title}</span><Arrow className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" /></Link>
          </li>
        ))}
        <li><Link href={localePath(locale, "/consulting/ai-solutions")} className={card}><span className="font-medium">{c.aiSolutions.title}</span><Arrow className="h-4 w-4 shrink-0" /></Link></li>
        <li><Link href={localePath(locale, "/consulting/pricing")} className={card}><span className="font-medium">{c.prices.title}</span><Arrow className="h-4 w-4 shrink-0" /></Link></li>
      </ul>
      <h3 className="mt-14 text-xl font-medium text-navy">{c.text.catalogue.allCategories}</h3>
      <ul className="mt-6 grid gap-3 sm:grid-cols-3">
        {others.map((x) => (
          <li key={x.id}><Link href={localePath(locale, x.path)} className={card}><span className="font-medium">{x.name}</span><Arrow className="h-4 w-4 shrink-0" /></Link></li>
        ))}
      </ul>
    </section>
  );
}
