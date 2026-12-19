import Link from "next/link";
import { localePath, type Locale } from "@/i18n/config";
import type { Content } from "@/content";
import { Hero } from "@/components/home/Hero";
import { Frame } from "@/components/home/Frame";

const line = "border-[#e8e6e3]";

/** The six catalogue destinations as one ruled strip; the current one is inverted. */
export function CatalogueTabs({ c, locale, current }: { c: Content; locale: Locale; current: string }) {
  const items = [
    ...c.catalogue.categories.map((x) => ({ id: x.id, href: x.path, label: x.navLabel })),
    { id: "ai-solutions", href: "/consulting/ai-solutions", label: c.text.catalogue.aiSolutions },
    { id: "pricing", href: "/consulting/pricing", label: c.text.catalogue.priceList },
  ];
  return (
    <Frame>
      <nav aria-label={c.text.catalogue.categoriesLabel}>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((it) => {
            const on = it.id === current;
            return (
              <li key={it.id} className={`border-b border-l last:border-r max-lg:nth-[2n]:border-r lg:border-b-0 ${line}`}>
                <Link
                  href={localePath(locale, it.href)}
                  aria-current={on ? "page" : undefined}
                  className={`flex h-full min-h-[5.5rem] items-center justify-center p-4 text-center transition-colors md:p-5 ${on ? "bg-black text-white" : "text-[#111] hover:bg-neutral-50"}`}
                >
                  <span className="text-[0.9375rem] leading-snug font-medium">{it.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </Frame>
  );
}

/** Page opening: the shared landscape-and-clouds hero at 75% height, then the catalogue strip. */
export function CatalogueHero({ c, locale, title, lead, current, enquiryLabel }: { c: Content; locale: Locale; kicker?: string; title: string; lead?: string; current: string; enquiryLabel?: string }) {
  return (
    <>
      <Hero
        locale={locale}
        hero={{ h1: title, lede: lead ?? "", primary: { label: enquiryLabel ?? "", href: "#contact" } }}
        ui={c.ui}
        image="/images/vivum-consulting.webp"
        wash
        short
        wideLede
      />
      <CatalogueTabs c={c} locale={locale} current={current} />
    </>
  );
}
