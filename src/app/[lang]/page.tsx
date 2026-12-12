import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { getUpcomingEvents } from "@/lib/cms-events";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { Hero } from "@/components/home/Hero";
import { Statement } from "@/components/home/Statement";
import { NetworkWheel, WhyGrid } from "@/components/home/Tresmares";
import { AreaShowcase } from "@/components/home/AreaShowcase";
import { ContactSection } from "@/components/forms/ContactSection";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { home } = await getContent(lang);
  return { title: { absolute: home.meta.title }, description: home.meta.description, alternates: { canonical: localePath(lang, "/") } };
}

// Keep one services showcase and a routed enquiry form at the close.
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);
  const h = c.home;
  const events = await getUpcomingEvents(lang);

  return (
    <>
      <Hero locale={lang} hero={h.hero} about={h.about} ui={c.ui} compactIntro wideLede />
      <Statement locale={lang} id="services" label={h.services.label} statement={h.services.statement} />
      <AreaShowcase locale={lang} divisions={c.divisions} text={c.text.home} />
      <WhyGrid label={h.why.label} title={h.why.title} items={h.why.items} />
      <NetworkWheel network={h.network} text={c.text.home} />
      <UpcomingEvents events={events} title={c.text.home.eventsTitle} />
      <ContactSection c={c} locale={lang} head={{ label: c.text.home.contactLabel, title: c.text.home.contactTitle, lede: c.text.home.contactLede }} />
    </>
  );
}
