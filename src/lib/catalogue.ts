// Helpers for the Service Catalogue: lookups, price tokens and the enquiry option each page opens with.
import type { Content } from "@/content";

export type CatalogueCategory = Content["catalogue"]["categories"][number];
export type CataloguePage = Content["catalogue"]["pages"][number];
export type CatalogueBlock = CataloguePage["blocks"][number];

export const PRICE_ON_REQUEST = "Price on request";

/** Enquiry option for each catalogue page (a consulting offer id, or a service-area id), where it is not an offer. */
const areaInterest: Record<string, string> = {
  "governance-committees": "organisation",
  "job-grading-benchmark": "organisation",
  "process-training-coaching": "process",
  "extended-programmes": "organisation",
  "ai-readiness-strategy-oversight": "ai",
  "eu-ai-act": "ai",
  "business-transformation": "unsure",
  pricing: "unsure",
};

export function categoryOf(c: Content, id: string) {
  return c.catalogue.categories.find((x) => x.id === id);
}

export function pagesOf(c: Content, categoryId: string) {
  return c.catalogue.pages.filter((p) => p.category === categoryId).sort((a, b) => a.order - b.order);
}

/** Consulting enquiry option (`/consulting?interest=…`) for a page in category 01. */
export function consultingInterest(c: Content, page: CataloguePage): string {
  return c.catalogue.offerPages.find((o) => o.slug === page.slug)?.offer ?? areaInterest[page.slug] ?? "unsure";
}

/** Replace {price:id} tokens with the price an editor entered in the CMS, or "Price on request". */
export function withPrices(text: string, c: Content): string {
  return text.replace(/\{price:([a-z-]+)\}/g, (_, id) => c.prices.items.find((i) => i.id === id)?.price.trim() || PRICE_ON_REQUEST);
}

export const priceOf = (c: Content, id: string) => c.prices.items.find((i) => i.id === id)?.price.trim() || PRICE_ON_REQUEST;
