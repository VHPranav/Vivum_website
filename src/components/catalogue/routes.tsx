import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { isLocale, localePath } from "@/i18n/config";
import { categoryOf, consultingInterest, pagesOf } from "@/lib/catalogue";
import { CataloguePageView, CatalogueEnquiry } from "./CatalogueShell";
import { ModernPageView } from "./ModernPageView";
import { PriceList } from "./PriceList";

type Params = { lang: string; slug?: string };

/** Find a catalogue page in a category (category 01 also serves the price list). */
async function find(lang: string, categoryId: string, slug?: string) {
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);
  const category = categoryOf(c, categoryId)!;
  const page = slug
    ? c.catalogue.pages.find((p) => p.slug === slug && (p.category === categoryId || (categoryId === "business-transformation" && p.category === "pricing")))
    : c.catalogue.pages.find((p) => p.slug === categoryId && p.category === categoryId);
  if (!page) notFound();
  return { c, lang, category, page };
}

export async function catalogueMetadata(params: Promise<Params>, categoryId: string): Promise<Metadata> {
  const { lang, slug } = await params;
  const { category, page } = await find(lang, categoryId, slug);
  const lead = page.blocks.find((b) => b.type === "lead")?.text;
  const path = !slug ? category.path : `${category.path}/${slug}`;
  return { title: page.title, description: lead, alternates: { canonical: localePath(lang as "en", path) } };
}

/** A catalogue page for category 02-04 (general enquiry form with the area preselected) or 01 (consulting form). */
export async function CatalogueRoute({ params, categoryId }: { params: Promise<Params>; categoryId: string }) {
  const { lang: rawLang, slug } = await params;
  const { c, lang, category, page } = await find(rawLang, categoryId, slug);
  const isConsulting = categoryId === "business-transformation";
  const priceList = page.category === "pricing";
  const enquiry = <CatalogueEnquiry c={c} locale={lang as "en"} label={category.name} interest={isConsulting ? consultingInterest(c, page) : category.interest} consulting={isConsulting} />;
  // Business Transformation & Advisory keeps its original layout; every other catalogue page uses the editorial one.
  if (isConsulting && !priceList) {
    return <CataloguePageView c={c} locale={lang as "en"} page={page} categoryId={categoryId} currentNav={categoryId} enquiry={enquiry} />;
  }
  return (
    <ModernPageView
      c={c}
      locale={lang as "en"}
      page={page}
      categoryId={priceList ? "" : categoryId}
      currentNav={priceList ? "pricing" : categoryId}
      after={priceList ? <PriceList c={c} /> : undefined}
      enquiry={enquiry}
    />
  );
}

export async function catalogueParams(categoryId: string) {
  const c = await getContent("en");
  // /consulting has its own page, so its overview ("business-transformation") is a detail page; for the other categories the landing page is the category page itself.
  const landing = categoryId === "business-transformation" ? "" : categoryId;
  return pagesOf(c, categoryId).filter((p) => p.slug !== landing).map((p) => ({ slug: p.slug }));
}

