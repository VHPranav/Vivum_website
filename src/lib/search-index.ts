import type { Content } from "@/content";

/** One search result: what the visitor sees (title, description, link) plus hidden words to match on. */
export type SearchEntry = { title: string; description: string; href: string; section: string; keywords: string };

const clip = (s: string | undefined, n = 160) => {
  const t = (s ?? "").replace(/\*\*/g, "").replace(/\{price:[^}]+\}/g, "").replace(/\s+/g, " ").trim();
  return t.length > n ? `${t.slice(0, n - 1).replace(/\s+\S*$/, "")}…` : t;
};

/**
 * Site search index (16 Dec review 1.5), built on the server from the same content the pages use,
 * so a CMS edit updates search too. Covers main pages, the Service Catalogue, AI solutions,
 * training, Wellbeing programmes and clinics, Education and Partners.
 */
export function buildSearchIndex(c: Content): SearchEntry[] {
  const S = c.text.search;
  const out: SearchEntry[] = [];
  const add = (section: string, title: string, description: string | undefined, href: string, keywords = "") =>
    out.push({ section, title, description: clip(description), href, keywords: clip(keywords, 400) });

  // Main pages and business areas.
  add(S.sections.pages, "Home", c.home.hero.lede, "/");
  for (const d of c.divisions) add(S.sections.areas, d.name, d.description, d.href, [d.short, d.audience, ...(d.highlights ?? [])].join(" "));
  add(S.sections.pages, c.partnersPage.title.join(" "), c.partnersPage.lede, "/partners");
  add(S.sections.pages, "Contact", c.contactPage.lede, "/contact", "email phone enquiry form get in touch");
  add(S.sections.pages, "About VIVUM", "An international group rooted in Montenegro, with four business areas and a network of partners.", "/about", "team people company group montenegro");

  // Service Catalogue pages.
  const catPath = (p: Content["catalogue"]["pages"][number]) => {
    if (p.category === "pricing") return "/consulting/pricing";
    const cat = c.catalogue.categories.find((x) => x.id === p.category);
    if (!cat) return null;
    return p.slug === p.category ? cat.path : `${cat.path}/${p.slug}`;
  };
  for (const p of c.catalogue.pages) {
    const href = catPath(p);
    if (!href) continue;
    const lead = p.blocks.find((b) => b.type === "lead")?.text ?? p.blocks.find((b) => b.type === "p")?.text;
    const body = p.blocks.map((b) => ("text" in b && typeof b.text === "string" ? b.text : "")).join(" ");
    const cat = c.catalogue.categories.find((x) => x.id === p.category);
    add(cat?.name ?? S.sections.catalogue, p.title, lead, href, body);
  }

  // AI solutions, each linked to its own card.
  add(S.sections.catalogue, c.aiSolutions.title, c.aiSolutions.lead, "/consulting/ai-solutions");
  for (const s of c.aiSolutions.solutions) add(c.aiSolutions.title, s.name, s.what, `/consulting/ai-solutions#${s.code.toLowerCase()}`, s.benefits);

  // Consulting training courses.
  for (const t of c.extras.consultingTraining.courses) add(c.extras.consultingTraining.title, t.name, t.headline, "/consulting#training", `${t.problem} training course ${t.duration}`);

  // Wellbeing: programmes and partner clinics.
  add(S.sections.wellbeing, c.wellness.title, [c.wellness.intro].flat().join(" "), "/wellbeing/programmes", "programmes ayurveda wellness retreat durations days");
  for (const p of c.wellness.programmes) add(S.sections.wellbeing, p.name, p.tagline ?? p.description, "/wellbeing/programmes", [p.subtitle, p.description, p.idealFor].join(" "));
  for (const p of c.extras.wellbeingPathways) {
    if (p.slug === "programmes") continue;
    add(S.sections.wellbeing, p.name, p.description, `/wellbeing/${p.slug}`, "AYUSH partner clinic ayurveda treatments appointment");
  }

  // Education: programmes and the on-request fee wording ("tuition").
  for (const p of c.extras.studyProgrammes) {
    add(S.sections.education, p.name, p.overview, "/education#programmes", [p.institution, p.level, p.duration, c.text.education.feesOnRequest, "tuition fees study university"].join(" "));
  }
  add(S.sections.education, c.text.education.feesOnRequest, S.tuitionDescription, "/education#enquiry", "tuition fees cost price study university");

  // Partners.
  for (const p of c.partnersPage.items) add(S.sections.partners, p.name, p.role, "/partners", [p.summary, p.type, p.location].join(" "));

  return out;
}
