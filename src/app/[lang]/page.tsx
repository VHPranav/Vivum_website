import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { getUpcomingEvents } from "@/lib/cms-events";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { Hero } from "@/components/home/Hero";
import { NetworkWheel, WhyGrid } from "@/components/home/Tresmares";
import { AboutBlock } from "@/components/home/AboutBlock";
import { Frame } from "@/components/home/Frame";
import { AreaCards } from "@/components/home/AreaCards";
import { ContactSection } from "@/components/forms/ContactSection";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { home } = await getContent(lang);
  return { title: { absolute: home.meta.title }, description: home.meta.description, alternates: { canonical: localePath(lang, "/") } };
}

// The four business areas sit directly under the opening; a routed enquiry form closes the page.
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);
  const h = c.home;
  const events = await getUpcomingEvents(lang);

  return (
    <>
      <Hero locale={lang} hero={h.hero} ui={c.ui} compactIntro wideLede />
      <AreaCards locale={lang} divisions={c.divisions} label={h.services.label} lede={h.services.statement} audience={c.text.home.audience} />
      <AboutBlock locale={lang} label={h.about.label} statement={h.about.statement} body={h.facts.body} link={h.about.link} />
      <WhyGrid label={h.why.label} title={h.why.title} items={h.why.items} />
      <NetworkWheel network={h.network} text={c.text.home} />
      <UpcomingEvents events={events} title={c.text.home.eventsTitle} />
      <Frame id="enquiry-frame">
        <ContactSection c={c} locale={lang} medium head={{ label: c.text.home.contactLabel, title: c.text.home.contactTitle, lede: c.text.home.contactLede }} />
      </Frame>
    </>
  );
}
