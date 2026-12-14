import Link from "next/link";
import type { Content } from "@/content";
import { localePath, type Locale } from "@/i18n/config";
import { Arrow } from "@/components/ui/Kit";

/**
 * The five VIVUM Ayurvedic wellness programmes and their 1-21 day structures (client document, Dec 2026).
 * Cards stay short; the treatments and day-by-day structure open on demand. The disclaimers are the
 * client's mandatory wording and are always visible, not hidden behind a control.
 */
export function WellnessProgrammes({ c, locale }: { c: Content; locale: Locale }) {
  const w = c.wellness;
  const t = c.text.wellness;
  return (
    <>
      <section aria-labelledby="wellness-title" className="container-page py-14 md:py-20">
        <h2 id="wellness-title" className="display-m max-w-3xl text-navy">{w.title}</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed text-ink/85">
          {w.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <p className="mt-6 text-sm font-medium text-green-deep">{w.tagline}</p>

        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {w.programmes.map((p) => (
            <li key={p.id} id={p.id} className="scroll-mt-28">
              <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 md:p-8">
                <p className="text-xs font-medium tracking-wide text-green-deep">{String(p.number).padStart(2, "0")} · {p.subtitle}</p>
                <h3 className="mt-2 text-2xl font-medium text-navy">{p.name}</h3>
                <p className="mt-2 font-medium text-ink">{p.tagline}</p>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85">
                  {p.description.map((d, i) => <p key={i}>{d}</p>)}
                </div>
                <p className="mt-4 text-sm"><span className="font-medium text-navy">{t.idealFor}: </span>{p.idealFor}</p>
                {"note" in p && p.note && <p className="mt-4 border-l-2 border-green-deep pl-4 text-sm text-ink/85">{p.note}</p>}

                <details className="group mt-5 border-t border-line pt-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-navy">
                    {t.experience}
                    <span aria-hidden className="text-lg transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink/85 marker:text-green-deep">
                    {p.includes.map((it, i) => <li key={i}>{it}</li>)}
                  </ul>
                </details>
                <details className="group border-t border-line pt-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-navy">
                    {t.structure}
                    <span aria-hidden className="text-lg transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <dl className="mt-3 space-y-3 text-sm">
                    {p.structure.map((s) => (
                      <div key={s.days} className="grid grid-cols-[4.5rem_1fr] gap-3">
                        <dt className="font-medium text-navy">{s.days} {s.days === 1 ? t.day : t.days}</dt>
                        <dd className="text-ink/85">{s.text}</dd>
                      </div>
                    ))}
                  </dl>
                </details>

                <Link href={`${localePath(locale, "/wellbeing/programmes")}?programme=${p.id}#enquiry`} className="group/cta mt-6 inline-flex items-center gap-3 self-start pt-2 text-sm font-medium text-navy">
                  <span className="link-u">{t.enquireAbout} {p.name}</span>
                  <Arrow className="h-3 w-4 transition-transform group-hover/cta:translate-x-1" />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="durations-title" className="container-page pb-14 md:pb-20">
        <h2 id="durations-title" className="display-m text-navy">{w.durationsTitle}</h2>
        <p className="mt-4 max-w-3xl text-base text-ink/85">{w.durationsLead}</p>
        <div className="mt-6 max-w-2xl overflow-x-auto rounded-xl border border-line">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-paper text-navy"><tr><th scope="col" className="px-4 py-3 font-medium">{t.duration}</th><th scope="col" className="px-4 py-3 font-medium">{t.experienceCol}</th></tr></thead>
            <tbody>
              {w.durations.map((d) => (
                <tr key={d.days} className="border-t border-line"><th scope="row" className="px-4 py-3 font-medium text-navy">{d.days} {d.days === 1 ? t.day : t.days}</th><td className="px-4 py-3">{d.label}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-12 text-xl font-medium text-navy">{w.personalisationTitle}</h3>
        <div className="mt-3 max-w-3xl space-y-3 text-base text-ink/85">
          {w.personalisation.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <aside role="note" className="mt-6 max-w-3xl rounded-xl bg-paper p-5 text-sm leading-relaxed text-ink/90">{w.disclaimer}</aside>
      </section>
    </>
  );
}
