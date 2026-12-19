import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { isLocale, localePath } from "@/i18n/config";
import { CatalogueHero } from "@/components/catalogue/CatalogueHero";
import { ModernBlocks } from "@/components/catalogue/ModernBlocks";
import { AiSolutionsBrowser } from "@/components/catalogue/AiSolutionsBrowser";
import { Frame } from "@/components/home/Frame";
import { CatalogueEnquiry } from "@/components/catalogue/CatalogueShell";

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
  return (
    <div className="service-page bg-white">
      <CatalogueHero c={c} locale={lang} kicker={c.text.catalogue.aiSolutions} title={ai.title} lead={ai.lead} current="ai-solutions" />
      <AiSolutionsBrowser solutions={ai.solutions} areas={ai.areas} groups={ai.groups} labels={c.text.catalogue} enquiryHref={localePath(lang, "/consulting?interest=ai")} />
      <Frame><div className="px-5 py-12 md:px-8 md:py-16"><ModernBlocks blocks={ai.intro} c={c} /></div></Frame>
      <CatalogueEnquiry c={c} locale={lang} label={c.text.catalogue.aiSolutions} interest="ai" consulting />
    </div>
  );
}
