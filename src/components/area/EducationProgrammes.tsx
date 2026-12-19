import Image from "next/image";
import Link from "next/link";
import { EnquiryAnchor } from "@/components/forms/EnquiryAnchor";
import { Arrow } from "@/components/ui/Kit";
import { reviewMode } from "@/lib/site";
import type { Content } from "@/content";
import { Frame, FrameHead } from "@/components/home/Frame";

export function EducationProgrammes({ content }: { content: Content }) {
  const studyProgrammes = content.extras.studyProgrammes;
  const t = content.text.education;
  const programmes = reviewMode ? studyProgrammes : [];

  return (
    <div id="programmes" className="scroll-mt-20 bg-white text-[#111]">
      <div aria-hidden className="relative h-[clamp(16rem,52svh,34rem)] w-full overflow-hidden bg-navy-deep">
        <Image src="/images/education-courtyard.webp" alt="" fill sizes="100vw" quality={90} className="object-cover object-[45%_55%]" />
      </div>

      <Frame id="education-partners" labelledBy="education-partners-title">
        <FrameHead id="education-partners-title" title="Our education partners" body="We present programmes from institutions we are authorised to represent, and work with a partner in India for prospective students there." />
        <ul className="grid border-t border-[#e8e6e3] md:grid-cols-2">
          <li className="flex flex-col px-5 py-10 md:px-8 md:py-12">
            <div className="relative h-16 w-52">
              <Image src="/images/partners/unimediteran-logo-full.png" alt="University Mediteran" fill sizes="208px" className="object-contain object-left" />
            </div>
            <p className="mt-6 text-sm text-[#666]">Academic partner · Podgorica, Montenegro</p>
            <h3 className="mt-2 text-xl leading-snug font-medium">Exclusive cooperation with University Mediteran</h3>
            <p className="mt-3 max-w-[34rem] text-[0.9375rem] leading-relaxed text-[#444]">VIVUM works in exclusive cooperation with University Mediteran, in accordance with our agreement. Admission and academic decisions remain with the university.</p>
            <a href="https://unimediteran.net/?lang=en" rel="noopener noreferrer" className="link-u mt-5 inline-block text-sm font-medium">Visit University Mediteran</a>
          </li>
          <li id="india-partner" className="flex scroll-mt-24 flex-col border-t border-[#e8e6e3] px-5 py-10 md:border-t-0 md:border-l md:px-8 md:py-12">
            <div aria-hidden className="h-16" />
            <p className="mt-6 text-sm text-[#666]">{t.partnerLabel}</p>
            <h3 id="india-partner-title" className="mt-2 text-xl leading-snug font-medium">{t.partnerName}</h3>
            <p className="mt-3 max-w-[34rem] text-[0.9375rem] leading-relaxed text-[#444]">{t.partnerBody}</p>
            <Link href="/partners" className="link-u mt-5 inline-block text-sm font-medium">See all partners</Link>
          </li>
        </ul>
      </Frame>

      <Frame labelledBy="programmes-title">
        <FrameHead id="programmes-title" title={<>{t.titleTop} {t.titleBottom}</>} body={t.lede} />
        <div className="px-5 pb-12 md:px-8 md:pb-16">
        {programmes.length === 0 && (
          <p className="border-t border-[#e8e6e3] pt-6 text-sm leading-relaxed text-[#666]">{t.pending}</p>
        )}

        {programmes.length > 0 && (
          <ol className="border-t border-[#e8e6e3]">
            {programmes.map((programme) => {
              const facts = Object.entries({
                [t.facts.level]: programme.level,
                [t.facts.duration]: programme.duration,
                [t.facts.ects]: programme.ects,
                [t.facts.language]: programme.language,
                [t.facts.intake]: programme.intake,
                [t.facts.deadline]: programme.deadline,
              }).filter(([, value]) => value !== undefined);
              // Unapproved fees, admission rules and document lists stay in the CMS until confirmed.
              const held = programme.detailsApproved !== true;
              const details = Object.entries({
                // 16 Dec review 4.15: no fee figures on the site; tuition is always on request.
                [t.details.tuition]: (
                  <EnquiryAnchor key="fees" className="link-u font-medium text-navy">
                    {t.feesOnRequest}
                  </EnquiryAnchor>
                ),
                [t.details.admission]: held ? undefined : programme.admissionRequirements,
                [t.details.documents]: held ? undefined : programme.documents,
                [t.details.process]: programme.applicationProcess,
              }).filter(([, value]) => value !== undefined);
              return (
                <li key={`${programme.institution}:${programme.name}:${programme.level}`} className="grid gap-10 border-b border-line py-12 lg:grid-cols-12 lg:gap-x-10 lg:py-16">
                  <div className="lg:col-span-5">
                    <p className="text-[0.675rem] font-medium tracking-[0.02em] uppercase">{[programme.institution, programme.location, programme.faculty].filter(Boolean).join(" · ")}</p>
                    <h3 className="mt-6 text-[clamp(2rem,1rem+2.6vw,3.75rem)] leading-[0.98] font-medium tracking-[-0.04em]">{programme.name}</h3>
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
          </ol>
        )}
        </div>
      </Frame>

      <Frame id="student-life" labelledBy="student-life-title">
        <div className="px-5 py-12 md:px-8 md:py-16">
          <h3 id="student-life-title" className="text-2xl font-medium tracking-tight sm:text-3xl">{t.studentLifeTitle}</h3>
          <dl className="mt-8 grid gap-6 md:grid-cols-3">
            {t.studentLife.map((item) => (
              <div key={item.title} className="border-t border-[#e8e6e3] pt-4">
                <dt className="font-medium">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#666]">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Frame>
    </div>
  );
}
