import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { AboutBlock } from "@/components/home/AboutBlock";
import { FactsRow, HowWeWork, NetworkBlock, PartnerBlock, TeamGrid, ValuesGrid } from "@/components/about/AboutSections";
import { Hero } from "@/components/home/Hero";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { about } = await getContent(lang);
  return { title: { absolute: about.meta.title }, description: about.meta.description, alternates: { canonical: localePath(lang, "/about") } };
}

// Company introduction → team → company figures → values → partner → video statements.
export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);
  const { about } = c;
  return (
    <>
      <Hero locale={lang} hero={about.hero} ui={c.ui} image={about.heroImage} wash />
      <AboutBlock id="who-we-are" locale={lang} label={about.intro.label} statement={about.intro.statement} body={about.factsIntro} link={{ label: c.text.about.exploreServices, href: "/#services" }} />
      <FactsRow items={c.home.facts.items} label={c.text.home.figuresLabel} />
      {/* Team portraits: pre-cropped to the person (public/images/team-*-crop.webp) so they stay sharp instead of being zoomed in CSS. */}
      <TeamGrid title={about.hero.primary.label} body={c.home.people.statement} members={c.home.people.members.map((m) => ({ ...m, src: m.src.replace("-studio-hq", "-crop") }))} />
      <ValuesGrid values={about.values} />
      <PartnerBlock partner={about.partner} />
      <NetworkBlock network={about.network} pathwaysTitle={c.text.about.networkTitle} locale={lang} />
      <HowWeWork title={c.home.how.label} scroll={about.scroll} />
    </>
  );
}
