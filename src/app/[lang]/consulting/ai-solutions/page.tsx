import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { isLocale, localePath } from "@/i18n/config";
import { Blocks } from "@/components/catalogue/Blocks";
import { AiSolutionsBrowser } from "@/components/catalogue/AiSolutionsBrowser";
import { CataloguePageView, CatalogueEnquiry } from "@/components/catalogue/CatalogueShell";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { aiSolutions } = await getContent(lang);
  return { title: aiSolutions.title, description: aiSolutions.lead, alternates: { canonical: localePath(lang, "/consulting/ai-solutions") } };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);
  const ai = c.aiSolutions;
  const page = {
    id: "ai-solutions", slug: "ai-solutions", category: "business-transformation", title: ai.title, order: 0, group: "",
    blocks: [{ type: "kicker", text: c.text.catalogue.aiSolutions }, { type: "lead", text: ai.lead }],
  };
  return (
    <CataloguePageView
      c={c}
      locale={lang}
      page={page}
      categoryId=""
      currentNav="ai-solutions"
      enquiry={
        <>
          <AiSolutionsBrowser solutions={ai.solutions} areas={ai.areas} groups={ai.groups} labels={c.text.catalogue} enquiryHref={localePath(lang, "/consulting?interest=ai")} />
          <div className="container-page pb-14"><Blocks blocks={ai.intro} c={c} /></div>
          <CatalogueEnquiry c={c} locale={lang} label={c.text.catalogue.aiSolutions} interest="ai" consulting />
        </>
      }
    />
  );
}
