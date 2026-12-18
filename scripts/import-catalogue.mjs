// Converts VIVUM's Service Catalogue package (catalogue.json) into the site's typed content file
// src/content/en/catalogue.ts. Re-run it when the client sends a new version of the package:
//   node scripts/import-catalogue.mjs "<path to catalogue.json>"
// Editors then change copy in Sanity (section documents "catalogue", "aiSolutions", "prices").
import { readFileSync, writeFileSync } from "node:fs";

const src = process.argv[2];
if (!src) { console.error("Usage: node scripts/import-catalogue.mjs <catalogue.json>"); process.exit(1); }
const data = JSON.parse(readFileSync(src, "utf8"));
const strip = (s) => s.replace(/\*\*/g, "").trim();

const categories = [
  { id: "business-transformation", segment: "01", name: "Business Transformation & Advisory", navLabel: "Business Transformation & Advisory", path: "/consulting", interest: "consulting" },
  { id: "eu-projects", segment: "02", name: "EU Projects & Funding", navLabel: "EU Projects & Funding", path: "/eu-projects", interest: "eu-projects" },
  { id: "marketing-communications", segment: "03", name: "Marketing, Communications & Digital Solutions", navLabel: "Marketing & Digital Solutions", path: "/marketing-communications", interest: "marketing" },
  { id: "data-protection", segment: "04", name: "Personal Data Protection (GDPR)", navLabel: "Data Protection (GDPR)", path: "/data-protection", interest: "gdpr" },
];
const catBySegment = Object.fromEntries(categories.map((c) => [c.segment, c.id]));

// Price placeholders in the client's text become {price:<id>} tokens, filled from the CMS "prices" section.
const priceIds = {
  "Consulting day — senior consultant": "consulting-day-senior",
  "Consulting day — consultant": "consulting-day",
  "In-house training (per day, group of up to 15)": "in-house-training",
  "Open seminar (per participant, per day)": "open-seminar",
  "Extended training programme": "extended-programme",
  "Coaching and mentoring (session or package)": "coaching-mentoring",
  "Monthly retainer": "monthly-retainer",
  "Fractional Chief AI & Transformation Officer (monthly)": "fractional-caito",
  "Training package / discount": "training-package",
};
const tokenFor = { training: { "[price]": ["{price:in-house-training}", "{price:open-seminar}"], "[discount]": ["{price:training-package}"] }, "s01-programmes": { "[enter]": ["{price:extended-programme}"] } };
function tokens(sectionId, text) {
  if (sectionId === "s01-training") {
    const q = [...tokenFor.training["[price]"]];
    return text.replace(/\[price\]/g, () => q.shift()).replace(/\[discount\]/g, tokenFor.training["[discount]"][0]);
  }
  if (sectionId === "s01-programmes") return text.replace(/\[enter\]/g, tokenFor["s01-programmes"]["[enter]"][0]);
  return text;
}

const blocksOf = (sec) => sec.blocks.filter((b) => b.type !== "ai_items").map((b) => {
  const out = { type: b.type };
  if (b.text !== undefined) out.text = tokens(sec.id, b.text);
  if (b.title !== undefined) out.title = b.title;
  if (b.items) out.items = b.items.map((t) => tokens(sec.id, t));
  if (b.head) out.head = b.head;
  if (b.rows) out.rows = b.rows.map((r) => r.map((c) => tokens(sec.id, c)));
  return out;
});

const isAi = (s) => s.id.startsWith("ai-ai-");
const pages = [];
const prices = { title: "Indicative price list", note: "Every proposal is tailor-made", items: [] };
const ai = { title: "", lead: "", intro: [], areas: [], groups: [], solutions: [] };

for (const sec of data.sections) {
  if (sec.id === "pricing") {
    const table = sec.blocks.find((b) => b.type === "table");
    prices.items = table.rows.map(([label]) => ({ id: priceIds[label], label, price: "" }));
    const callout = sec.blocks.find((b) => b.type === "callout");
    pages.push({ id: sec.slug, slug: sec.slug, category: "pricing", title: sec.title, order: sec.order, group: "", blocks: blocksOf(sec).filter((b) => b.type !== "table") });
    prices.note = callout?.title ?? prices.note;
    continue;
  }
  if (sec.id === "s01-ai-catalogue") {
    ai.title = sec.title;
    ai.lead = sec.blocks.find((b) => b.type === "lead").text;
    const areasTable = sec.blocks.find((b) => b.type === "table");
    ai.areas = areasTable.rows.filter((r) => r[0] !== "+").map(([code, name, scope]) => ({ code, name: strip(name), scope }));
    // Intro = everything after the areas table (selection, governance, platform).
    const idx = sec.blocks.indexOf(areasTable);
    ai.intro = blocksOf({ ...sec, blocks: sec.blocks.slice(idx + 1) });
    continue;
  }
  if (isAi(sec)) {
    const items = sec.blocks.find((b) => b.type === "ai_items").items;
    const area = items[0].code.split("-")[0];
    ai.groups.push({ id: sec.slug, area, title: sec.title, lead: sec.blocks.find((b) => b.type === "lead")?.text ?? "", note: sec.blocks.find((b) => b.type === "note")?.text ?? "" });
    for (const it of items) ai.solutions.push({ code: it.code, area, group: sec.slug, name: it.name, what: it.what, benefits: it.benefits });
    continue;
  }
  pages.push({ id: sec.slug, slug: sec.slug, category: catBySegment[sec.segment], title: sec.title, order: sec.order, group: "", blocks: blocksOf(sec) });
}

// Existing Consulting offers and the catalogue page that describes the same service.
const offerPages = [
  { offer: "performance-management-system", slug: "performance-kpi-bonus" },
  { offer: "business-process-scan", slug: "screening-priorities-projects" },
  { offer: "project-management-in-practice", slug: "training" },
  { offer: "ai-maturity-assessment", slug: "ai-readiness-assessment" },
  { offer: "process-led-ai-strategy-roadmap", slug: "ai-readiness-strategy-oversight" },
  { offer: "workflow-automation-specification", slug: "bpm-digitalisation" },
  { offer: "fractional-ai-transformation-officer", slug: "ai-programme" },
];

const out = { categories, offerPages, pages };
// One name per service across menu, homepage, service pages and footer (Sandra, 16 Dec, item 1.2).
// Applied to whole quoted values only, so running text such as "see the indicative price list" is untouched.
const names = [
  ['"Business Transformation & Advisory', '"Business Transformation & Executive Advisory'],
  ['"Marketing & Digital Solutions"', '"Marketing, Communications & Digital Solutions"'],
  ['"Data Protection (GDPR)"', '"Personal Data Protection (GDPR)"'],
  ['"Indicative price list"', '"Pricing & Quotations"'],
  ['"AI solutions catalogue"', '"AI Solutions"'],
  // 16 Dec review 4.16: point running text at the page that is actually published.
  ['See the indicative price list.', 'Prices are on Pricing & Quotations.'],
  ['— see the indicative price list.', '— see Pricing & Quotations.'],
];
const json = (v) => names.reduce((s, [a, b]) => s.replaceAll(a, b), JSON.stringify(v, null, 2));
const file = `// Generated by scripts/import-catalogue.mjs from the client's Service Catalogue package (${data.version}).
// This is the seed and fallback: the live copy is edited in Sanity (sections "catalogue", "aiSolutions", "prices").
// Do not hard-code counts anywhere: solutions and areas are lists that editors extend.

export const catalogue = ${json(out)};

export const aiSolutions = ${json(ai)};

export const prices = ${json(prices)};
`;
writeFileSync(new URL("../src/content/en/catalogue.ts", import.meta.url), file);
console.log("pages", pages.length, "| solutions", ai.solutions.length, "| areas", ai.areas.length, "| groups", ai.groups.length, "| price lines", prices.items.length);
