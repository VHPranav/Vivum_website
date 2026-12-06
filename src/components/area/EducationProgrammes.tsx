import Image from "next/image";
import { Arrow } from "@/components/ui/Kit";
import { reviewMode } from "@/lib/site";
import { studyProgrammes } from "@/content/en/study-programmes";

export function EducationProgrammes() {
  return (
    <section id="programmes" aria-labelledby="programmes-title" className="scroll-mt-24 text-navy">
      <div className="relative lg:motion-safe:grid">
        <div aria-hidden className="relative h-[clamp(15rem,52vw,28rem)] bg-navy-deep lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:col-start-1 lg:motion-safe:row-start-1 lg:motion-safe:h-svh lg:motion-safe:self-start">
          <Image src="/images/education-courtyard.webp" alt="" fill sizes="100vw" className="object-cover object-[45%_center]" />
          <div className="absolute inset-0 hidden bg-gradient-to-l from-navy-ink/65 via-navy-ink/10 to-transparent lg:motion-safe:block" />
        </div>

        <div className="relative lg:motion-safe:col-start-1 lg:motion-safe:row-start-1">
          <div className="container-page -mt-8 pb-8 lg:motion-safe:mt-0 lg:motion-safe:pb-0">
            <div className="space-y-4 lg:motion-safe:ml-auto lg:motion-safe:max-w-[34rem] lg:motion-safe:space-y-0">
              <div className="lg:motion-safe:flex lg:motion-safe:min-h-svh lg:motion-safe:items-center lg:motion-safe:py-20">
                <header className="w-full rounded-2xl bg-navy-deep p-6 text-white shadow-xl shadow-navy-ink/15 sm:p-9 lg:p-10">
                  <h2 id="programmes-title" className="display-m max-w-[13ch]">Study programmes</h2>
                  <p className="mt-4 max-w-sm leading-relaxed text-white/90">Get guidance on study options in Montenegro and preparing your application.</p>
                  <a href="#enquiry" className="mt-6 inline-flex min-h-11 max-w-full items-center gap-3 rounded-full bg-white px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-cream focus-visible:outline-white sm:px-5">
                    Enquire about study programmes <Arrow className="h-4 w-4 shrink-0" />
                  </a>
                  {studyProgrammes.length === 0 && (
                    <p className="mt-6 border-t border-white/25 pt-4 text-sm leading-relaxed text-white/85">Programme listings are pending confirmation. You can already share your study interests and preferred intake.</p>
                  )}
                </header>
              </div>

              {reviewMode && (
                <>
                  <div className="lg:motion-safe:flex lg:motion-safe:min-h-[65svh] lg:motion-safe:items-center lg:motion-safe:py-12">
                    <section id="academic-partner" aria-labelledby="academic-partner-title" className="w-full scroll-mt-24 overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-xl shadow-navy-ink/15">
                      <div className="p-6 sm:p-9 lg:p-10">
                        <p className="label">Academic partner</p>
                        <h3 id="academic-partner-title" className="mt-3 max-w-[21ch] text-2xl leading-tight font-medium tracking-tight sm:text-3xl">University Mediterranean Montenegro</h3>
                      </div>
                      <dl className="grid gap-4 border-t border-navy/10 bg-mist px-6 py-5 text-sm leading-relaxed min-[420px]:grid-cols-2 sm:px-9 lg:px-10">
                        <div>
                          <dt className="font-semibold">Application guidance</dt>
                          <dd className="mt-1">VIVUM explains entry requirements and helps you prepare your documents.</dd>
                        </div>
                        <div>
                          <dt className="font-semibold">Admissions</dt>
                          <dd className="mt-1">The university reviews applications and makes admissions decisions.</dd>
                        </div>
                      </dl>
                    </section>
                  </div>
                  <div className="lg:motion-safe:flex lg:motion-safe:min-h-[65svh] lg:motion-safe:items-center lg:motion-safe:py-12">
                    <section id="india-partner" aria-labelledby="india-partner-title" className="w-full scroll-mt-24 overflow-hidden rounded-2xl border border-navy/10 bg-cream shadow-xl shadow-navy-ink/15">
                      <div className="p-6 sm:p-9 lg:p-10">
                        <p className="label">Education partner for India</p>
                        <h3 id="india-partner-title" className="mt-3 text-2xl leading-tight font-medium tracking-tight sm:text-3xl">ZT Group International</h3>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed sm:text-base">Prospective students in India can ask about studying in Montenegro and the application support available.</p>
                      </div>
                      <a href="#enquiry" className="flex min-h-12 items-center justify-between gap-3 border-t border-navy/15 px-6 py-4 text-sm font-medium transition-colors hover:bg-white/65 sm:px-9 lg:px-10">
                        Ask about studying in Montenegro <Arrow className="h-4 w-4 shrink-0" />
                      </a>
                    </section>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container-page pb-12 md:pb-16 lg:pt-8">
        {studyProgrammes.length > 0 && (
          <ul className="mt-8 grid gap-6 lg:grid-cols-2">
            {studyProgrammes.map((programme) => (
              <li key={`${programme.institution}:${programme.name}:${programme.level}:${programme.intake}`} className="rounded-xl bg-[#f1f0ec] p-6 md:p-8">
                <p className="label">{programme.institution} · {programme.faculty}</p>
                <h3 className="mt-3 text-2xl font-medium">{programme.name}</h3>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {Object.entries({
                    Qualification: programme.qualification,
                    Level: programme.level,
                    Duration: programme.duration,
                    ECTS: programme.ects,
                    "Language of instruction": programme.language,
                    Tuition: programme.tuition,
                    Intake: programme.intake,
                    "Application deadline": programme.deadline,
                    "Admission requirements": programme.admissionRequirements,
                    "Required documents": programme.documents,
                    "Application process": programme.applicationProcess,
                  }).map(([label, value]) => (
                    <div key={label}>
                      <dt className="font-medium">{label}</dt>
                      <dd className="mt-1">{value}</dd>
                    </div>
                  ))}
                </dl>
                {programme.universityContact && <a href={programme.universityContact.href} className="link-u mt-6 inline-block">{programme.universityContact.label}</a>}
              </li>
            ))}
          </ul>
        )}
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
