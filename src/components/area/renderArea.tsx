import Image from "next/image";
import { EducationProgrammes } from "./EducationProgrammes";
import { workforceSectors } from "@/content/en/workforce-sectors";
import { ConsultingOffers } from "./ConsultingOffers";
import { Arrow } from "@/components/ui/Kit";
import Link from "next/link";
import { wellbeingPathways } from "@/content/en/wellbeing-pathways";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import type { DivisionId } from "@/content/en/common";
import { AreaDetail } from "./AreaDetail";
import { LandingSections } from "./LandingSections";
import { landingContent } from "@/content/en/landing";
import { ContactSection } from "@/components/forms/ContactSection";

export function areaMetadata(lang: string, id: DivisionId): Metadata {
  if (!isLocale(lang)) return {};
  const c = getContent(lang);
  const d = c.divisions.find((x) => x.id === id)!;
  return { title: d.name, description: c.areaPages[id].lede, alternates: { canonical: localePath(lang, d.href) } };
}

export function AreaRoute({ lang, id }: { lang: string; id: DivisionId }) {
  if (!isLocale(lang)) notFound();
  const c = getContent(lang);
  const others = c.divisions
    .filter((d) => d.id !== id)
    .map((d) => ({ id: d.id, href: d.href, title: c.areaPages[d.id].title, lede: d.description, facts: c.areaPages[d.id].facts }));
  const page = c.areaPages[id];
  return (
    <div className="service-page bg-white">
    <AreaDetail page={page} others={others} locale={lang} otherLabel="Other areas" afterHero={id === "wellbeing" && (
      <section id="pathways" aria-labelledby="pathways-title" className="container-page scroll-mt-24 py-16 md:py-24">
        <h2 id="pathways-title" className="display-m text-navy">Choose your wellbeing pathway</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy">Explore specialist Ayurveda care with AYUSH, or choose a structured multi-day programme from VIVUM.</p>
        <div className="mt-8 rounded-2xl bg-[#f1f0ec] px-2 pt-10 pb-20 sm:px-6 sm:pt-4">
          <div className="relative mx-auto aspect-[2400/1120] max-w-5xl">
            <Image src="/images/europe-dots.svg" alt="" fill unoptimized className="object-contain" />
            <ul aria-label="AYUSH locations">
              {wellbeingPathways.filter((entry) => "mapPosition" in entry).map((entry) => (
                <li key={entry.slug} className="absolute" style={entry.mapPosition}>
                  <Link
                    href={localePath(lang, `/wellbeing/${entry.slug}`)}
                    className="group absolute -inset-5 h-10 w-10 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                  >
                    <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-green-deep shadow-sm" />
                    <span className={`absolute left-1/2 flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium whitespace-nowrap text-navy shadow-sm group-hover:border-navy group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-navy sm:px-4 sm:text-base ${entry.slug === "ayush-london" ? "bottom-8" : "top-8"}`}>
                      {entry.name}
                      <Arrow className="h-4 w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {wellbeingPathways.filter((entry) => entry.slug === "programmes").map((entry) => (
          <Link key={entry.slug} href={localePath(lang, `/wellbeing/${entry.slug}`)} className="group mt-6 flex flex-col gap-6 rounded-2xl bg-navy p-6 text-white transition-colors hover:bg-navy-deep sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="text-2xl leading-tight font-medium">{entry.name}</h3>
              <p className="mt-3 leading-relaxed text-white/90">{entry.description}</p>
            </div>
            <span className="flex shrink-0 items-center gap-2 text-sm font-medium">
              Explore programmes <Arrow className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </section>
    )}>
      {id === "consulting" && <ConsultingOffers />}
      {id === "education" && <EducationProgrammes />}
      <LandingSections content={landingContent[id]} workforce={id === "workforce"} locale={lang} />
      {id === "workforce" && (
        <section id="sectors" aria-labelledby="sectors-title" className="container-page scroll-mt-24 py-16 md:py-24">
          <h2 id="sectors-title" className="display-m text-navy">Industries and roles</h2>
          <p className="mt-4 max-w-2xl text-lg">Use these examples to describe your staffing needs. Available roles and sourcing markets are confirmed for each enquiry.</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workforceSectors.map(({ name, roles }) => (
              <li key={name} className="rounded-xl bg-[#f1f0ec] p-6">
                <h3 className="text-xl font-medium">{name}</h3>
                <p className="mt-3 leading-relaxed">{roles}</p>
              </li>
            ))}
          </ul>
          <a href="#enquiry" className="link-u mt-8 inline-block font-medium">Submit your staffing requirements</a>
        </section>
      )}
      <ContactSection
        c={c}
        locale={lang}
        kind={id}
        head={{ label: page.cta.label, title: id === "workforce" ? "Tell us who you need." : "Let’s discuss your next step.", lede: landingContent[id].audience }}
        submitLabel={page.cta.label}
      />
    </AreaDetail>
    </div>
  );
}
