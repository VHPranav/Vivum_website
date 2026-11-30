import { studyProgrammes } from "@/content/en/study-programmes";

export function EducationProgrammes() {
  return (
    <section id="programmes" aria-labelledby="programmes-title" className="container-page scroll-mt-24 py-16 md:py-24">
      <h2 id="programmes-title" className="display-m text-navy">Study programmes</h2>
      {studyProgrammes.length === 0 ? (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Programme listings will appear here once confirmed. Tell us what you’d like to study and when you plan to start.
        </p>
      ) : (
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
      <a href="#enquiry" className="link-u mt-6 inline-block font-medium">Enquire about study programmes</a>
      <div className="mt-12 grid gap-5 border-t border-line pt-8 md:grid-cols-2">
        <h3 className="text-2xl font-medium">Planning to study in Montenegro</h3>
        <p className="max-w-xl leading-relaxed">Compare the language of instruction, campus location and intake for your chosen programme. When budgeting, consider tuition alongside housing, transport and everyday living costs.</p>
      </div>
    </section>
  );
}
