import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Arrow } from "@/components/ui/Kit";
import { SplitLines } from "@/components/motion/Text";
import { pagesOf } from "@/lib/catalogue";

// Soft tints from the site palette, one per category.
const tints: Record<string, string> = {
  "business-transformation": "bg-sky",
  "eu-projects": "bg-mist",
  "marketing-communications": "bg-cream",
  "data-protection": "bg-white",
};

/** On /consulting: the whole Service Catalogue, as four expanding category panels and this category's services. */
export function CatalogueIndex({ c, locale }: { c: Content; locale: Locale }) {
  const own = pagesOf(c, "business-transformation").filter((p) => p.slug !== "business-transformation");
  const here = c.catalogue.categories[0];
  const row = "group/row relative flex items-center gap-5 border-b border-line py-5 transition-all duration-500 hover:pl-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy";
  return (
    <section aria-labelledby="catalogue-title" className="bg-white py-24 text-navy md:py-36">
      <div className="container-page">
        <SplitLines as="h2" id="catalogue-title" className="font-serif text-[clamp(3.1rem,0.9rem+7.6vw,9.5rem)] leading-[0.95] font-light tracking-[-0.02em] text-navy">{c.text.catalogue.categoriesLabel}</SplitLines>

        <p className="mt-14 text-[0.8125rem] font-medium text-navy/60">{c.text.catalogue.allCategories}</p>
        <ul className="mt-4 flex flex-col gap-3 lg:h-[24rem] lg:flex-row">
          {c.catalogue.categories.map((x) => {
            const current = x.id === here.id;
            return (
              <li key={x.id} className="lg:flex-1 lg:transition-[flex] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:flex-[2.4] lg:focus-within:flex-[2.4]">
                <Link href={localePath(locale, x.path)} aria-current={current ? "page" : undefined} className={`group relative flex h-full min-h-36 flex-col justify-between overflow-hidden rounded-2xl border border-line p-6 transition-colors duration-500 hover:border-navy md:p-7 ${tints[x.id] ?? "bg-white"} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy`}>
                  <span aria-hidden className="pointer-events-none absolute -right-4 -bottom-10 font-serif text-[11rem] leading-none font-light text-navy/[0.07] transition-transform duration-700 group-hover:-translate-y-3">{x.segment}</span>
                  <span className="relative font-serif text-lg text-navy/60">{x.segment}</span>
                  <span className="relative">
                    <span className="block font-serif text-[clamp(1.5rem,1rem+1vw,2.25rem)] leading-[1.08] font-light">{x.name}</span>
                    <span className="mt-4 flex items-center gap-3 text-[0.8125rem] font-medium">
                      <span className="flex size-9 items-center justify-center rounded-full bg-navy text-white transition-transform duration-500 group-hover:translate-x-1"><Arrow className="h-3 w-4" /></span>
                      <span className="link-u">{c.text.catalogue.explore}</span>
                      {current && <span className="rounded-full border border-green-deep/40 px-2.5 py-0.5 text-[0.6875rem] text-green-deep">{c.text.catalogue.here}</span>}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-20 font-serif text-[clamp(1.75rem,1rem+2vw,3rem)] leading-tight font-light">{here.name}</h3>
        <ul className="mt-8 grid gap-x-16 border-t border-navy lg:grid-cols-2">
          {own.map((p, k) => (
            <li key={p.slug}>
              <Link href={localePath(locale, `/consulting/${p.slug}`)} className={row}>
                <span className="w-8 shrink-0 font-serif text-sm text-navy/45">{String(k + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-[1.0625rem] leading-snug md:text-[1.1875rem]">{p.title}</span>
                <Arrow className="h-3 w-4 shrink-0 text-navy/50 transition-transform duration-500 group-hover/row:translate-x-1 group-hover/row:text-navy" />
                <span aria-hidden className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-green transition-transform duration-700 group-hover/row:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {[
            { href: "/consulting/ai-solutions", label: c.aiSolutions.title },
            { href: "/consulting/pricing", label: c.prices.title },
          ].map((x) => (
            <Link key={x.href} href={localePath(locale, x.href)} className="group flex items-center justify-between gap-6 rounded-2xl bg-navy p-7 text-white transition-colors duration-500 hover:bg-navy-deep md:p-9">
              <span className="font-serif text-[clamp(1.5rem,1rem+1.2vw,2.5rem)] leading-tight font-light">{x.label}</span>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-navy transition-transform duration-500 group-hover:translate-x-1"><Arrow className="h-3 w-4" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
