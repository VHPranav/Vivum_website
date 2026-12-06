import { AyurvedaIntroduction } from "./AyurvedaIntroduction";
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
import { reviewMode } from "@/lib/site";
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

export function AreaRoute({ lang, id, enquiryCategory }: { lang: string; id: DivisionId; enquiryCategory?: string }) {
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
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy">Choose AYUSH London or AYUSH Montenegro for Ayurveda consultations and individual treatments. For a structured multi-day programme, explore VIVUM Longevity &amp; Wellbeing Programmes.</p>
        <h3 className="mt-10 text-xl font-medium text-navy">AYUSH clinics</h3>
        <div className="relative mx-auto mt-6 max-w-6xl pt-32 pb-40 min-[900px]:py-0">
          <div className="relative aspect-[2400/1120]">
          <Image src="/images/europe-dots.svg" alt="" fill unoptimized className="pointer-events-none object-contain brightness-[.62] saturate-125" />
          <ul aria-label="AYUSH locations">
            {wellbeingPathways.filter((entry) => "mapPosition" in entry).map((entry) => {
              const isLondon = entry.slug === "ayush-london";
              return (
                <li key={entry.slug} className="absolute" style={entry.mapPosition}>
                  <Link
                    href={localePath(lang, `/wellbeing/${entry.slug}`)}
                    className="group absolute -inset-[22px] h-11 w-11 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
                  >
                    <span aria-hidden="true" className="absolute top-1/2 left-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-green-deep shadow-sm" />
                    <span className={`absolute left-1/2 block w-[min(14rem,70vw)] -translate-x-1/2 overflow-hidden rounded-xl border border-line bg-white text-navy shadow-md transition-colors group-hover:border-navy group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-navy min-[900px]:top-1/2 min-[900px]:bottom-auto min-[900px]:w-64 min-[900px]:translate-x-0 min-[900px]:-translate-y-1/2 ${isLondon ? "bottom-9 min-[900px]:right-12 min-[900px]:left-auto" : "top-9 min-[900px]:left-12"}`}>
                      <span className="relative block aspect-[3/1]">
                        <Image src={entry.image} alt="" fill sizes="256px" className="object-cover object-[65%_58%]" />
                      </span>
                      <span className="block p-3">
                        <span className="flex items-center justify-between gap-2 text-base font-medium">{entry.name}<Arrow className="h-4 w-4 shrink-0" /></span>
                        <span className="mt-1 block text-sm leading-snug">{entry.description}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          </div>
        </div>
        <h3 className="mt-10 text-xl font-medium text-navy">Multi-day programmes</h3>
        {wellbeingPathways.filter((entry) => entry.slug === "programmes").map((entry) => (
          <Link key={entry.slug} href={localePath(lang, `/wellbeing/${entry.slug}`)} className="mx-auto mt-6 grid max-w-2xl overflow-hidden rounded-xl border border-line bg-white text-navy shadow-sm hover:border-navy sm:grid-cols-[12rem_1fr]">
            <span className="relative block aspect-[3/1] sm:aspect-auto">
              <Image src={entry.image} alt="" fill sizes="(max-width: 639px) 100vw, 192px" className="object-cover" />
            </span>
            <span className="flex items-center justify-between gap-4 p-5">
              <span>
                <span className="block text-lg font-medium">{entry.name}</span>
                <span className="mt-1 block text-sm">{entry.description}</span>
              </span>
              <Arrow className="h-5 w-5 shrink-0" />
            </span>
          </Link>
        ))}
      </section>
    )}>
      {id === "wellbeing" && <AyurvedaIntroduction />}
      {id === "consulting" && <ConsultingOffers />}
      {id === "education" && <EducationProgrammes />}
      <LandingSections content={landingContent[id]} workforce={id === "workforce"} locale={lang} />
      {id === "workforce" && (
        <section id="sectors" aria-labelledby="sectors-title" className="container-page scroll-mt-24 py-16 md:py-24">
          <h2 id="sectors-title" className="display-m text-navy">Industries and roles</h2>
          <p className="mt-4 max-w-2xl text-lg">Use these examples to describe your staffing needs. Available roles and sourcing markets are confirmed for each enquiry.</p>
          {reviewMode && (
            <dl className="mt-6 grid max-w-4xl gap-4 rounded-xl bg-mist p-5 text-navy sm:grid-cols-2 sm:gap-6">
              <div>
                <dt className="font-medium">Candidate sourcing</dt>
                <dd className="mt-1 text-sm leading-relaxed">India and the UAE are proposed sourcing markets. Availability depends on the role and recruitment partner.</dd>
              </div>
              <div>
                <dt className="font-medium">Employer markets</dt>
                <dd className="mt-1 text-sm leading-relaxed">Employers in Montenegro and the wider region can enquire. Coverage is confirmed for each hiring location.</dd>
              </div>
            </dl>
          )}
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
        head={id === "education"
          ? {
              label: "Student enquiries",
              title: "Ask about studying in Montenegro",
              lede: "Share your study interests and preferred intake so VIVUM can guide you. Submit formal applications through the university’s admissions process.",
            }
          : { label: page.cta.label, title: id === "workforce" ? "Tell us who you need." : "Let’s discuss your next step.", lede: landingContent[id].audience }}
        submitLabel={id === "education" ? "Send student enquiry" : page.cta.label}
        defaultCategory={id === "consulting" && c.consulting.services.categories.some(({ id }) => id === enquiryCategory) ? enquiryCategory : undefined}
      />
    </AreaDetail>
    </div>
  );
}
