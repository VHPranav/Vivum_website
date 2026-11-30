import type { Metadata } from "next";
import { AyushLocationPreview } from "@/components/area/AyushLocationPreview";
import { Hero } from "@/components/home/Hero";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/forms/ContactSection";
import { getContent } from "@/content";
import { programmeCatalogue, proposedProgrammeDurations, proposedProgrammes, wellbeingPathways } from "@/content/en/wellbeing-pathways";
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

  const euro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  return (
    <div className="service-page bg-white pb-16">
      <Hero
        locale={lang}
        image={entry.image}
        hero={{ h1: entry.name, lede: entry.description, primary: { label: "Send an enquiry", href: "#enquiry" } }}
        about={{
          label: entry.name,
          statement: "availability" in entry ? entry.availability : "Ask about consultations, treatments and availability for your preferred dates.",
          link: { label: "Explore all wellbeing pathways", href: "/wellbeing#pathways" },
        }}
        ui={getContent(lang).ui}
        statementId="location-intro"
        wash
        compactIntro
      />
      {entry.slug !== "programmes" && <AyushLocationPreview location={entry.slug} />}
      {entry.slug === "programmes" && reviewMode && catalogue.length === 0 && (
        <section aria-labelledby="programme-preview-title" className="container-page pb-16">
          <div className="rounded-2xl bg-paper p-5 text-navy sm:p-8 lg:p-12">
            <h2 id="programme-preview-title" className="display-m">Signature programme preview</h2>
            <p className="mt-4 max-w-2xl leading-relaxed">VIVUM’s proposed 7-, 14- and 21-day programmes start with a wellness assessment. Treatments and activities are tailored to the guest. Prices and availability are subject to VIVUM approval.</p>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {proposedProgrammes.map((item) => (
                <li key={item.name} className="rounded-xl border border-line bg-white p-5">
                  <h3 className="text-lg font-medium">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{item.treatments}.</p>
                  <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-sm">
                    {proposedProgrammeDurations.map((days, index) => (
                      <div key={days}>
                        <dt>{days} days</dt>
                        <dd className="mt-1 font-medium">{euro.format(item.prices[index])}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
            <a href="#enquiry" className="link-u mt-6 inline-block font-medium">Enquire about a VIVUM programme</a>
          </div>
        </section>
      )}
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
