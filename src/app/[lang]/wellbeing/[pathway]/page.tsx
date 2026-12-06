import type { Metadata } from "next";
import { SignatureProgrammePreview } from "@/components/area/SignatureProgrammePreview";
import { AyushMontenegroDetails } from "@/components/area/AyushMontenegroDetails";
import { AyushLocationPreview } from "@/components/area/AyushLocationPreview";
import { Hero } from "@/components/home/Hero";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/forms/ContactSection";
import { getContent } from "@/content";
import { programmeCatalogue, programmeFormats, wellbeingPathways } from "@/content/en/wellbeing-pathways";
import { reviewMode } from "@/lib/site";
import { isLocale, localePath } from "@/i18n/config";

type Props = PageProps<"/[lang]/wellbeing/[pathway]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return wellbeingPathways.map(({ slug }) => ({ pathway: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, pathway } = await params;
  const entry = wellbeingPathways.find(({ slug }) => slug === pathway);
  if (!entry || !isLocale(lang)) notFound();
  return {
    title: entry.name,
    description: entry.description,
    alternates: { canonical: localePath(lang, `/wellbeing/${entry.slug}`) },
  };
}

export default async function Page({ params }: Props) {
  const { lang, pathway } = await params;
  const entry = wellbeingPathways.find(({ slug }) => slug === pathway);
  if (!entry || !isLocale(lang)) notFound();

  const catalogue = programmeCatalogue.map((item) => ({
    name: item.name, intro: item.objective,
    details: { "Who it’s for": item.audience, Duration: item.duration, Package: item.package, Schedule: item.structure, "What’s included": item.included, Exclusions: item.excluded, Location: item.location, Price: item.price, "Optional extras": item.extras },
  }));

  return (
    <div className="service-page bg-white pb-16">
      <Hero
        locale={lang}
        image={entry.image}
        hero={{
          h1: entry.name,
          lede: entry.description,
          primary: { label: "Send an enquiry", href: "#enquiry" },
          website: "website" in entry
            ? { label: `Visit ${entry.name} website`, href: entry.website }
            : undefined,
        }}
        about={{
          label: entry.name,
          statement: "availability" in entry ? entry.availability : "Start with a consultation to discuss your goals, suitable treatments and availability with an AYUSH practitioner.",
          link: { label: "Explore all wellbeing pathways", href: "/wellbeing#pathways" },
        }}
        ui={getContent(lang).ui}
        statementId="location-intro"
        wash
        compactIntro
        wideLede={"website" in entry}
      />
      {entry.slug === "ayush-london" && <AyushLocationPreview location={entry.slug} />}
      {entry.slug === "ayush-montenegro" && <AyushMontenegroDetails showProposedMenu={reviewMode} />}
      {entry.slug === "programmes" && reviewMode && catalogue.length === 0 && (
        <section id="programme-formats" aria-labelledby="programme-formats-title" className="container-page scroll-mt-24 pb-16 text-navy">
          <div className="rounded-2xl bg-mist p-5 sm:p-8 lg:p-12">
            <h2 id="programme-formats-title" className="display-m">Planned programme formats</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="border-t border-navy/15 pt-4">
                <h3 className="font-medium">Programme lengths</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {programmeFormats.durations.map((days) => (
                    <li key={days} className="rounded-full border border-navy/15 bg-white px-3 py-1.5 text-sm">{days} days</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-navy/15 pt-4">
                <h3 className="font-medium">Programme categories</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {programmeFormats.categories.map((category) => (
                    <li key={category} className="rounded-full border border-navy/15 bg-white px-3 py-1.5 text-sm">{category}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed">The available lengths, inclusions and prices for each category are subject to VIVUM approval.</p>
          </div>
        </section>
      )}
      {entry.slug === "programmes" && reviewMode && catalogue.length === 0 && <SignatureProgrammePreview locale={lang} />}
      {entry.slug === "programmes" && catalogue.length > 0 && (
        <section className="container-page grid gap-8 py-10 md:grid-cols-2" aria-label="Catalogue">
          {catalogue.map((item) => (
            <article key={item.name} className="border-t border-line pt-6">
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
      )}
      <ContactSection c={getContent(lang)} locale={lang} kind={entry.kind}
        head={{ label: entry.name, title: "Send an enquiry", lede: "Share your preferences and dates. An enquiry does not confirm an appointment." }}
      />
    </div>
  );
}
