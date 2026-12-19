import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { Frame, FrameHead } from "@/components/home/Frame";
import { pagesOf } from "@/lib/catalogue";

/** On /consulting: the whole Service Catalogue as four category cells, this category's services, and two links. */
export function CatalogueIndex({ c, locale }: { c: Content; locale: Locale }) {
  const own = pagesOf(c, "business-transformation").filter((p) => p.slug !== "business-transformation");
  const here = c.catalogue.categories[0];
  const line = "border-[#e8e6e3]";
  const row = "group/row flex items-center gap-5 border-b py-5 transition-colors duration-300 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black " + line;
  return (
    <Frame id="catalogue" labelledBy="catalogue-title" innerClassName="text-[#111]">
      <FrameHead id="catalogue-title" title={c.text.catalogue.categoriesLabel} body={c.text.catalogue.allCategories} />
      <ul className={`grid border-t sm:grid-cols-2 lg:grid-cols-4 ${line}`}>
        {c.catalogue.categories.map((x, i) => {
          const current = x.id === here.id;
          return (
            <li key={x.id} className={`flex ${line} border-b lg:border-b-0 ${i % 2 === 1 ? "sm:border-l" : ""} lg:border-l lg:first:border-l-0`}>
              <Link href={localePath(locale, x.path)} aria-current={current ? "page" : undefined} className="group flex min-h-44 w-full flex-col justify-between px-5 py-8 transition-colors duration-300 hover:bg-neutral-50 md:px-6 md:py-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black">
                <span className="block text-xl leading-tight font-medium">{x.name}</span>
                <span className="mt-6 flex items-center gap-3 text-[0.8125rem] font-medium">
                  <span className="flex size-9 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-1"><Arrow className="h-3 w-4" /></span>
                  <span className="link-u">{c.text.catalogue.explore}</span>
                  {current && <span className="rounded-full border border-black/30 px-2.5 py-0.5 text-[0.6875rem]">{c.text.catalogue.here}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <h3 className={`border-t px-5 pt-10 pb-6 text-xl font-medium md:px-8 ${line}`}>{here.name}</h3>
      <ul className={`grid border-t px-5 md:px-8 lg:grid-cols-2 lg:gap-x-16 ${line}`}>
        {own.map((p) => (
          <li key={p.slug}>
            <Link href={localePath(locale, `/consulting/${p.slug}`)} className={row}>
              <span className="flex-1 text-base leading-snug">{p.title}</span>
              <Arrow className="h-3 w-4 shrink-0 text-black/50 transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:text-black" />
            </Link>
          </li>
        ))}
      </ul>

      <div className={`mt-10 grid border-t md:grid-cols-2 ${line}`}>
        {[
          { href: "/consulting/ai-solutions", label: c.aiSolutions.title },
          { href: "/consulting/pricing", label: c.prices.title },
        ].map((x, i) => (
          <Link key={x.href} href={localePath(locale, x.href)} className={`group flex items-center justify-between gap-6 px-5 py-8 transition-colors duration-300 hover:bg-neutral-50 md:px-8 md:py-10 ${line} ${i ? "max-md:border-t md:border-l" : ""}`}>
            <span className="text-xl leading-tight font-medium">{x.label}</span>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-1"><Arrow className="h-3 w-4" /></span>
          </Link>
        ))}
      </div>
    </Frame>
  );
}
