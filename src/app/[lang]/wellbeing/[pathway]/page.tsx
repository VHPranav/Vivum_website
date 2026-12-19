import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { notFound } from "next/navigation";
import { Frame } from "@/components/home/Frame";
import { ContactSection } from "@/components/forms/ContactSection";
import { getContent } from "@/content";
import { currencyFor, programmeCatalogue, wellbeingPathways as staticPathways, type PathwayDetails } from "@/content/en/wellbeing-pathways";
import { WellnessExperience } from "@/components/wellbeing/WellnessExperience";
import { ClinicDetails } from "@/components/wellbeing/ClinicDetails";
import { isLocale, localePath } from "@/i18n/config";

type Props = PageProps<"/[lang]/wellbeing/[pathway]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return staticPathways.map(({ slug }) => ({ pathway: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, pathway } = await params;
  if (!isLocale(lang)) notFound();
  const entry = (await getContent(lang)).extras.wellbeingPathways.find(({ slug }) => slug === pathway);
  if (!entry) notFound();
  return {
    title: entry.name,
    description: entry.description,
    alternates: { canonical: localePath(lang, `/wellbeing/${entry.slug}`) },
  };
}

export default async function Page({ params, searchParams }: Props) {
  const [{ lang, pathway }, sp] = await Promise.all([params, searchParams]);
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);
  const { appointmentAvailability, appointmentRequest } = c.extras;
  const entry = c.extras.wellbeingPathways.find(({ slug }) => slug === pathway);
  if (!entry) notFound();

  const catalogue = programmeCatalogue.map((item) => ({
    name: item.name, intro: item.objective,
    details: { "Who it’s for": item.audience, Duration: item.duration, Package: item.package, Schedule: item.structure, "What’s included": item.included, Exclusions: item.excluded, Location: item.location, Price: item.price, "Optional extras": item.extras },
  }));

  const asked = entry.slug === "programmes" ? c.wellness.programmes.find((x) => x.id === sp.programme)?.name : undefined;

  const askedDuration = entry.slug === "programmes" ? c.wellness.durations.find((d) => String(d.days) === sp.duration)?.days : undefined;

  return (
    <div className="service-page bg-white pb-16">
      <Hero
        locale={lang}
        image={entry.image}
        hero={{
          h1: entry.name,
          lede: entry.description,
          primary: { label: appointmentRequest, href: "#enquiry" },
        }}
        ui={c.ui}
        wash
        short
        wideLede
      />
      <Frame id="location-intro">
        <div className="mx-auto max-w-[44rem] px-5 py-12 text-center md:px-8 md:py-16">
          <p className="text-base leading-relaxed text-[#111] lg:text-lg">
            {entry.slug === "programmes" ? c.text.wellbeingPage.programmesIntro : c.text.wellbeingPage.clinicIntro}
          </p>
          <Link href={localePath(lang, "/wellbeing#pathways")} className="link-u mt-5 inline-block text-sm font-medium">{c.text.wellbeingPage.exploreAll}</Link>
        </div>
      </Frame>
      <ClinicDetails details={(entry as { details?: PathwayDetails }).details} currency={currencyFor(entry.kind)} labels={c.text.wellbeingPage} />
      {entry.slug === "programmes" && <WellnessExperience w={c.wellness} t={c.text.wellness} locale={lang} />}
      {entry.slug === "programmes" && catalogue.length > 0 && (
        <Frame innerClassName="text-[#111]">
        <section className="grid gap-8 px-5 py-12 md:grid-cols-2 md:px-8 md:py-16" aria-label="Catalogue">
          {catalogue.map((item) => (
            <article key={item.name} className="border-t border-[#e8e6e3] pt-6">
              <h2 className="text-2xl font-medium text-navy">{item.name}</h2>
              <p className="mt-3">{item.intro}</p>
              <dl className="my-5 space-y-3">
                {Object.entries(item.details).map(([label, value]) => value && (
                  <div key={label}>
                    <dt className="font-medium">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <a href="#enquiry" className="link-u text-sm font-medium text-navy">Enquire about {item.name}</a>
            </article>
          ))}
        </section>
        </Frame>
      )}
      <Frame id="enquiry-frame">
      <ContactSection c={c} locale={lang} kind={entry.kind} defaultCategory={asked} defaultDuration={askedDuration ? String(askedDuration) : undefined}
        submitLabel={appointmentRequest}
        head={{ label: entry.name, title: appointmentRequest, lede: appointmentAvailability }}
      />
      </Frame>
    </div>
  );
}
