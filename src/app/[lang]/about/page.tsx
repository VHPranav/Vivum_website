import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { Partner, ScrollStatements, Values } from "@/components/about/About";
import { Hero } from "@/components/home/Hero";
import { FactsGrid, PeopleRow } from "@/components/home/Tresmares";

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
      <Hero locale={lang} hero={about.hero} about={about.intro} ui={c.ui} image={about.heroImage} statementId="who-we-are" wash />
      <PeopleRow people={c.home.people} />
      <FactsGrid locale={lang} text={c.text.home} facts={{ ...c.home.facts, body: about.factsIntro, link: { label: c.text.about.exploreServices, href: "/#services" } }} />
      <Values values={about.values} />
      <Partner partner={about.partner} />
      <section id="international-network" aria-labelledby="international-network-title" className="scroll-mt-24 bg-[#f1f0ec] py-16 md:py-24">
        <div className="container-page">
          <h2 id="international-network-title" className="display-m text-navy">{about.network.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed">{about.network.intro}</p>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {about.network.markets.map(({ name, description }) => (
              <li key={name} className="border-t border-navy/20 pt-5">
                <h3 className="text-xl font-medium text-navy">{name}</h3>
                <p className="mt-3 leading-relaxed">{description}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-14 text-2xl font-medium text-navy">{c.text.about.networkTitle}</h3>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {about.network.pathways.map(({ name, href, description }) => (
              <li key={name} className="rounded-xl bg-white p-6">
                <h4 className="text-lg font-medium text-navy"><Link href={localePath(lang, href)} className="link-u">{name}</Link></h4>
                <p className="mt-3 leading-relaxed">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ScrollStatements scroll={about.scroll} />
    </>
  );
}
