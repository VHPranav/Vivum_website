import { AyurvedaIntroduction } from "./AyurvedaIntroduction";
import Image from "next/image";
import { EducationProgrammes } from "./EducationProgrammes";
import { ConsultingOffers } from "./ConsultingOffers";
import { Arrow } from "@/components/ui/Kit";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { formFields } from "@/lib/forms";
import { reviewMode } from "@/lib/site";
import type { DivisionId } from "@/content/en/common";
import { AreaDetail } from "./AreaDetail";
import { LandingSections } from "./LandingSections";
import { PartnerFeature } from "./PartnerFeature";
import { ContactSection } from "@/components/forms/ContactSection";
import { CatalogueIndex } from "@/components/catalogue/CatalogueIndex";

export async function areaMetadata(lang: string, id: DivisionId): Promise<Metadata> {
  if (!isLocale(lang)) return {};
  const c = await getContent(lang);
  const d = c.divisions.find((x) => x.id === id)!;
  return { title: d.name, description: c.areaPages[id].lede, alternates: { canonical: localePath(lang, d.href) } };
}

export async function AreaRoute({ lang, id, enquiryCategory, solution }: { lang: string; id: DivisionId; enquiryCategory?: string; solution?: string }) {
  if (!isLocale(lang)) notFound();
  const c = await getContent(lang);
  const { wellbeingPathways, appointmentAvailability, landingContent } = c.extras;
  const others = c.divisions
    .filter((d) => d.id !== id)
    .map((d) => ({ id: d.id, href: d.href, title: c.areaPages[d.id].title, lede: d.description, facts: c.areaPages[d.id].facts }));
  const page = c.areaPages[id];
  const consultingSelection = id === "consulting" && formFields("consulting", c)
    .find(({ name }) => name === "category")?.options?.some(({ value }) => value === enquiryCategory)
    ? enquiryCategory
    : undefined;
  const askedSolution = id === "consulting" ? c.aiSolutions.solutions.find((s) => s.code === solution) : undefined;
  const partner = reviewMode && id !== "consulting" ? c.partnersPage.items.find((item) => item.area === id) : undefined;
  return (
    <div className="service-page bg-white">
    <AreaDetail page={page} others={others} locale={lang} audienceLabel={c.text.areaEnquiry.audience} otherLabel={c.text.wellbeingPage.otherAreas} afterHero={id === "consulting" ? <><ConsultingOffers content={c} /><CatalogueIndex c={c} locale={lang} /></> : id === "wellbeing" && (
      <section id="pathways" aria-labelledby="pathways-title" className="container-page scroll-mt-24 py-16 md:py-24">
        <h2 id="pathways-title" className="display-m text-navy">{c.text.wellbeingPage.pathwaysTitle}</h2>
        <h3 className="mt-10 text-xl font-medium text-navy">{c.text.wellbeingPage.clinicsTitle}</h3>
        <div className="relative mx-auto mt-6 max-w-6xl pt-32 pb-40 min-[900px]:py-0">
          <div className="relative aspect-[2400/1120]">
          <Image src="/images/europe-dots.svg" alt="" fill unoptimized className="pointer-events-none object-contain brightness-[.62] saturate-125" />
          <ul aria-label={c.text.wellbeingPage.clinicsMapLabel}>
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
        <h3 className="mt-10 text-xl font-medium text-navy">{c.text.wellbeingPage.programmesTitle}</h3>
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
      {id === "wellbeing" && <AyurvedaIntroduction content={c} />}
      {id === "education" && <EducationProgrammes content={c} />}
      {partner && <PartnerFeature partner={partner} id={id === "education" ? "academic-partner" : undefined} />}
      <LandingSections content={landingContent[id]} workforce={id === "workforce"} text={c.text.landing} />
      <ContactSection
        c={c}
        locale={lang}
        kind={id}
        head={id === "education"
          ? {
              label: c.text.education.enquiryHead.label,
              title: c.text.education.enquiryHead.title,
              lede: c.text.education.enquiryHead.lede,
            }
          : id === "wellbeing"
            ? { label: c.divisions.find((division) => division.id === id)!.name, title: page.cta.label, lede: appointmentAvailability }
            : id === "workforce"
              ? {
                  label: c.text.workforcePage.enquiryLabel,
                  title: page.cta.label,
                  lede: c.text.workforcePage.enquiryLede,
                }
              : { label: page.cta.label, title: c.text.areaEnquiry.defaultTitle, lede: landingContent[id].audience }}
        submitLabel={id === "education" ? c.text.education.enquiryHead.submit : page.cta.label}
        defaultCategory={consultingSelection}
        defaultMessage={askedSolution && `${askedSolution.code} ${askedSolution.name}: `}
      />
    </AreaDetail>
    </div>
  );
}
