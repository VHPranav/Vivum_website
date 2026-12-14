import { wellbeingPathways } from "@/content/en/wellbeing-pathways";
import { catalogue } from "@/content/en/catalogue";
import type { MetadataRoute } from "next";
import { reviewMode, siteUrl } from "@/lib/site";

// Public, indexable pages. Division stubs are listed so their URLs are stable from day one.
const paths = ["/", "/wellbeing", "/education", "/workforce", "/consulting", "/about", "/partners", "/contact", ...wellbeingPathways.map(({ slug }) => `/wellbeing/${slug}`),
  "/consulting/ai-solutions",
  ...catalogue.pages.map((p) => {
    const cat = catalogue.categories.find((x) => x.id === p.category);
    return p.category === "pricing" ? "/consulting/pricing" : p.slug === cat?.id ? cat.path : `${cat?.path}/${p.slug}`;
  }).filter((p) => p !== "/consulting"),
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (reviewMode) return [];
  return paths.map((p) => ({ url: `${siteUrl}${p === "/" ? "" : p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : 0.8 }));
}
