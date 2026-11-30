import type { Metadata } from "next";
import Link from "next/link";
import { AyushLocationPreview } from "@/components/area/AyushLocationPreview";
import { Hero } from "@/components/home/Hero";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/forms/ContactSection";
import { getContent } from "@/content";
import { programmeCatalogue, proposedBudvaTreatments, proposedProgrammeDurations, proposedProgrammes, wellbeingPathways } from "@/content/en/wellbeing-pathways";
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
      {entry.slug === "ayush-montenegro" && reviewMode && (
        <section id="budva-treatment-menu" aria-labelledby="budva-menu-title" className="container-page scroll-mt-24 pb-16">
          <div className="rounded-2xl border border-line bg-white p-5 text-navy sm:p-8 lg:p-12">
            <p className="label">VIVUM · Planned Budva launch</p>
            <h2 id="budva-menu-title" className="display-m mt-3">Proposed individual treatments</h2>
            <p className="mt-4 max-w-2xl leading-relaxed">Preview of the Budva menu. Prices, opening details and availability are subject to VIVUM approval. Shirodhara and Pizhichil also require approval for specialist delivery.</p>
            <table className="mt-6 w-full text-left text-sm sm:text-base">
              <thead className="border-b border-line">
                <tr>
                  <th scope="col" className="py-3 pr-3 font-medium">Treatment</th>
                  <th scope="col" className="py-3 pr-3 font-medium">Duration</th>
                  <th scope="col" className="py-3 text-right font-medium">Proposed price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {proposedBudvaTreatments.map((item) => (
                  <tr key={item.name}>
                    <th scope="row" className="py-3 pr-3 font-medium">{item.name}</th>
                    <td className="py-3 pr-3 whitespace-nowrap">{item.duration} min</td>
                    <td className="py-3 text-right">{euro.format(item.price)}{item.perPerson && " / person"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {entry.slug === "programmes" && reviewMode && catalogue.length === 0 && (
        <section aria-labelledby="programme-preview-title" className="container-page pb-16">
          <div className="rounded-2xl bg-paper p-5 text-navy sm:p-8 lg:p-12">
            <h2 id="programme-preview-title" className="display-m">Signature programme preview</h2>
            <p className="mt-4 max-w-2xl leading-relaxed">VIVUM’s proposed 7-, 14- and 21-day programmes start with a wellness assessment. Treatments and activities are tailored to the guest. Prices and availability are subject to VIVUM approval.</p>
            <div className="mt-6 grid gap-4 border-y border-line py-5 sm:grid-cols-2">
              <div>
                <h3 className="font-medium">What’s included in the proposed programme</h3>
                <p className="mt-2 text-sm leading-relaxed">An initial wellness assessment, a personalised schedule, selected treatments and supporting activities, and a final review with guidance for continuing at home.</p>
              </div>
              <div>
                <h3 className="font-medium">Accommodation and extras</h3>
                <p className="mt-2 text-sm leading-relaxed">Accommodation and hotel meals are arranged separately. Ask VIVUM to confirm any optional services and their cost alongside your programme quote.</p>
              </div>
            </div>
            <ul className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {proposedProgrammes.map((item) => (
                <li key={item.name} className="rounded-xl border border-line bg-white p-5">
                  <h3 className="text-lg font-medium">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed"><span className="font-medium">Example treatments and activities</span><br />{item.treatments}.</p>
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
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-medium">
              <a href="#enquiry" className="link-u">Enquire about a VIVUM programme</a>
              <Link href={localePath(lang, "/wellbeing/ayush-montenegro#budva-treatment-menu")} className="link-u">See the proposed Budva treatment menu</Link>
            </div>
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
