import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/forms/ContactSection";
import { getContent } from "@/content";
import { programmeCatalogue, wellbeingPathways } from "@/content/en/wellbeing-pathways";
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
      <section className="container-page pt-32 pb-10 md:pt-40">
        <Link href={localePath(lang, "/wellbeing#pathways")} className="link-u text-sm text-navy">Longevity &amp; Wellbeing</Link>
        <h1 className="display-l mt-6 max-w-4xl text-navy">{entry.name}</h1>
        <p className="mt-6 max-w-xl text-xl text-navy">{entry.description}</p>
        <a href="#enquiry" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-navy px-6 py-3 font-medium text-white hover:bg-navy-deep">
          Send an enquiry
        </a>
        {"website" in entry ? (
          <a href={entry.website} className="link-u mt-4 block w-fit text-navy">
            Visit {entry.name}
          </a>
        ) : (
          <p className="mt-4 max-w-xl leading-relaxed text-navy">{entry.availability}</p>
        )}
      </section>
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
