import { AyurvedaIntroduction } from "./AyurvedaIntroduction";
import Image from "next/image";
import { EducationProgrammes } from "./EducationProgrammes";
import { ConsultingOffers } from "./ConsultingOffers";
import { Arrow } from "@/components/ui/Kit";
import Link from "next/link";
import { appointmentAvailability, wellbeingPathways } from "@/content/en/wellbeing-pathways";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import { getContent } from "@/content";
import { formFields } from "@/lib/forms";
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
  const consultingSelection = id === "consulting" && formFields("consulting", c)
    .find(({ name }) => name === "category")?.options?.some(({ value }) => value === enquiryCategory)
    ? enquiryCategory
    : undefined;
  const partner = reviewMode && id !== "consulting" ? c.partnersPage.items.find((item) => item.area === id) : undefined;
  return (
    <div className="service-page bg-white">
    <AreaDetail page={page} others={others} locale={lang} otherLabel="Other areas" afterHero={id === "consulting" ? <ConsultingOffers /> : id === "wellbeing" && (
      <section id="pathways" aria-labelledby="pathways-title" className="container-page scroll-mt-24 py-16 md:py-24">
        <h2 id="pathways-title" className="display-m text-navy">Choose your wellbeing pathway</h2>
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
      {id === "education" && <EducationProgrammes />}
      {partner && (
        <section id={id === "education" ? "academic-partner" : undefined} aria-labelledby={partner.id} className="container-page scroll-mt-24 py-12 text-navy md:py-16">
          <h2 id={partner.id} className="display-m">{partner.name}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed">{partner.summary} {partner.vivumRole} {partner.partnerRole}</p>
          {partner.website && <a href={partner.website} className="link-u mt-5 inline-block font-medium">Visit {partner.name} website</a>}
        </section>
      )}
      <LandingSections content={landingContent[id]} workforce={id === "workforce"} />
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
          : id === "wellbeing"
            ? { label: c.divisions.find((division) => division.id === id)!.name, title: page.cta.label, lede: appointmentAvailability }
            : id === "workforce"
              ? {
                  label: "Employer enquiries",
                  title: page.cta.label,
                  lede: "Share your hiring requirements so VIVUM can introduce you to Kinster.",
                }
              : { label: page.cta.label, title: "Let’s discuss your next step.", lede: landingContent[id].audience }}
        submitLabel={id === "education" ? "Send student enquiry" : page.cta.label}
        defaultCategory={consultingSelection}
      />
    </AreaDetail>
    </div>
  );
}
