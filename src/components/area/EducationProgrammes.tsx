import Image from "next/image";
import { EnquiryAnchor } from "@/components/forms/EnquiryAnchor";
import { Arrow } from "@/components/ui/Kit";
import { reviewMode } from "@/lib/site";
import type { Content } from "@/content";

export function EducationProgrammes({ content }: { content: Content }) {
  const studyProgrammes = content.extras.studyProgrammes;
  const programmes = reviewMode ? studyProgrammes : [];

  return (
    <section id="programmes" aria-labelledby="programmes-title" className="scroll-mt-24 bg-white text-navy">
      <div aria-hidden className="relative h-[clamp(16rem,52svh,34rem)] w-full overflow-hidden bg-navy-deep">
        <Image src="/images/education-courtyard.webp" alt="" fill sizes="100vw" quality={90} className="object-cover object-[45%_55%]" />
      </div>

      <div className="container-page py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <p className="label flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
              Study programmes
            </p>
            <h2 id="programmes-title" className="mt-6 text-[clamp(2.75rem,1rem+6vw,7rem)] leading-[0.92] font-normal tracking-[-0.045em]">
              Study in<br />Montenegro
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-6 lg:col-span-4 lg:col-start-9">
            <p className="max-w-[24rem] text-[1.375rem] leading-[1.25] font-medium tracking-[-0.015em]">Get guidance on study options in Montenegro and preparing your application.</p>
          </div>
        </div>

        {programmes.length === 0 && (
          <p className="mt-14 border-t border-navy pt-6 text-sm leading-relaxed text-navy/75">Programme listings are pending confirmation. You can already share your study interests and preferred intake.</p>
        )}

        {programmes.length > 0 && (
          <ol className="mt-16 border-t border-navy md:mt-24">
            {programmes.map((programme, i) => {
              const facts = Object.entries({
                Level: programme.level,
                Duration: programme.duration,
                ECTS: programme.ects,
                "Language of instruction": programme.language,
                Intake: programme.intake,
                "Application deadline": programme.deadline,
              }).filter(([, value]) => value !== undefined);
              const details = Object.entries({
                Tuition: programme.tuition,
                "Admission requirements": programme.admissionRequirements,
                "Required documents": programme.documents,
                "Application process": programme.applicationProcess,
              }).filter(([, value]) => value !== undefined);
              return (
                <li key={`${programme.institution}:${programme.name}:${programme.level}`} className="grid gap-10 border-b border-line py-12 lg:grid-cols-12 lg:gap-x-10 lg:py-16">
                  <div className="lg:col-span-5">
                    <p className="text-[0.675rem] font-medium tracking-[0.02em] uppercase"><span className="text-navy/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span><span className="mx-3 text-navy/30">/</span>{[programme.institution, programme.location, programme.faculty].filter(Boolean).join(" · ")}</p>
                    <h3 className="mt-6 text-[clamp(2rem,1rem+2.6vw,3.75rem)] leading-[0.98] font-normal tracking-[-0.04em]">{programme.name}</h3>
                    <p className="mt-6 max-w-[30rem] text-[1.0625rem] leading-relaxed text-navy/80">{programme.overview}</p>
                    <div className="mt-8 flex flex-col items-start gap-3 text-sm font-medium">
                      <EnquiryAnchor className="link-u group inline-flex items-center gap-3">
                        {programme.enquiryLabel}
                        <Arrow />
                      </EnquiryAnchor>
                      {programme.universityContact && <a href={programme.universityContact.href} className="link-u text-navy/75">{programme.universityContact.label}</a>}
                    </div>
                  </div>
                  <div className="lg:col-span-6 lg:col-start-7">
                    <dl className="grid grid-cols-2 border-t border-navy">
                      {facts.map(([label, value], k) => (
                        <div key={label} className={`border-b border-line py-5 ${k % 2 === 1 ? "border-l pl-6" : "pr-6"}`}>
                          <dt className="text-[0.675rem] font-medium tracking-[0.02em] uppercase">{label}</dt>
                          <dd className="mt-2 text-[0.9375rem] leading-snug font-bold">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <dl>
                      {details.map(([label, value]) => (
                        <div key={label} className="grid gap-2 border-b border-line py-5 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-6">
                          <dt className="text-[0.675rem] font-medium tracking-[0.02em] uppercase">{label}</dt>
                          <dd className="text-[0.875rem] leading-relaxed text-navy/80">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
              );
            })}
            {reviewMode && (
              <li id="india-partner" className="grid scroll-mt-24 gap-6 py-12 lg:grid-cols-12 lg:gap-x-10 lg:py-14">
                <div className="lg:col-span-5">
                  <p className="text-[0.675rem] font-medium tracking-[0.02em] uppercase"><span className="text-navy/50 tabular-nums">{String(programmes.length + 1).padStart(2, "0")}</span><span className="mx-3 text-navy/30">/</span>Education partner for India</p>
                  <h3 id="india-partner-title" className="mt-6 text-[clamp(1.75rem,1rem+1.8vw,2.75rem)] leading-[1] font-normal tracking-[-0.035em]">ZT Group International</h3>
                </div>
                <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
                  <p className="max-w-[30rem] text-[1.0625rem] leading-relaxed text-navy/80">Prospective students in India can ask about studying in Montenegro and the application support available.</p>
                </div>
              </li>
            )}
          </ol>
        )}
      </div>

      <div className="container-page pb-12 md:pb-16">
        <section id="student-life" aria-labelledby="student-life-title" className="mt-5 scroll-mt-24 rounded-2xl bg-mist p-6 sm:p-8 lg:p-10">
          <h3 id="student-life-title" className="text-2xl font-medium tracking-tight sm:text-3xl">Studying and living in Montenegro</h3>
          <dl className="mt-6 grid gap-5 md:grid-cols-3">
            <div className="border-t border-navy/15 pt-4">
              <dt className="font-semibold">Culture beyond campus</dt>
              <dd className="mt-2 text-sm leading-relaxed">Explore Podgorica’s museums and galleries and get to know Montenegro’s history and contemporary culture.</dd>
            </div>
            <div className="border-t border-navy/15 pt-4">
              <dt className="font-semibold">Places to explore on weekends</dt>
              <dd className="mt-2 text-sm leading-relaxed">Take a break on the Adriatic coast or spend time outdoors at Skadar Lake and in Montenegro’s mountain national parks.</dd>
            </div>
            <div className="border-t border-navy/15 pt-4">
              <dt className="font-semibold">Plan your student budget</dt>
              <dd className="mt-2 text-sm leading-relaxed">Compare campuses and intake dates. Budget for tuition, housing, transport and everyday expenses together.</dd>
            </div>
          </dl>
        </section>
      </div>
    </section>
  );
}
