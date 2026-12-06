import { Arrow } from "@/components/ui/Kit";
import { ayushLocationPreviews } from "@/content/en/ayush-location-previews";
import { ayushMontenegroRollout, proposedBudvaTreatments } from "@/content/en/wellbeing-pathways";

const clinic = ayushLocationPreviews["ayush-montenegro"];
const euro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function AyushMontenegroDetails({ showProposedMenu }: { showProposedMenu: boolean }) {
  return (
    <div className="text-navy">
      <section aria-labelledby="clinic-preview-title" className="bg-mist py-16 md:py-24">
        <div className="container-page grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <p className="label">{clinic.location}</p>
            <h2 id="clinic-preview-title" className="display-m mt-4 max-w-[16ch]">Treatments and clinic details</h2>
            <p className="mt-5 max-w-lg leading-relaxed">{clinic.note}</p>
            <div className="mt-8 max-w-lg rounded-xl border border-navy/15 bg-white p-6 sm:p-8">
              <h3 className="text-lg font-medium">Visiting the clinic</h3>
              <address className="mt-4 space-y-3 border-l-2 border-gold pl-4 text-sm leading-relaxed not-italic">
                <p className="font-semibold">{clinic.address}</p>
                <p>{clinic.hours}</p>
                <a className="link-u inline-flex min-h-11 items-center" href={`tel:${clinic.phone.replaceAll(" ", "")}`}>{clinic.phone}</a>
              </address>
            </div>
          </div>

          <div>
            <ul className="divide-y divide-navy/15 border-y border-navy/15">
              {clinic.items.map((item) => (
                <li key={item.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 py-5 sm:gap-x-6">
                  <div>
                    <h3 className="text-lg font-medium leading-tight sm:text-xl">{item.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed">{item.description}</p>
                  </div>
                  <div className="text-right text-sm tabular-nums">
                    <p className="whitespace-nowrap font-semibold">{item.price}</p>
                    <p className="mt-1 whitespace-nowrap">{item.duration}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a href="#enquiry" className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-navy-deep">
              Send an enquiry <Arrow className="h-4 w-4" />
            </a>
            <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
              {clinic.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex min-h-11 items-center justify-between gap-3 border-b border-navy/15 text-sm transition-colors hover:border-navy">
                    {link.label}<Arrow className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="rollout" aria-labelledby="rollout-title" className="scroll-mt-24 bg-navy-deep py-16 text-white md:py-24">
        <div className="container-page">
          <h2 id="rollout-title" className="display-m max-w-[22ch]">AYUSH Montenegro rollout plan</h2>
          <ol className="mt-10 grid gap-7 md:mt-14 md:grid-cols-3 md:gap-8">
            {ayushMontenegroRollout.map((phase, index) => (
              <li key={phase.title} className="border-t border-white/30 pt-5">
                <p className="text-xs font-medium tracking-[0.16em] text-gold-soft uppercase">Phase {index + 1}</p>
                <h3 className="mt-3 text-xl font-medium leading-tight sm:text-2xl">{phase.title}</h3>
                <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-white/85 sm:text-base">{phase.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {showProposedMenu && (
        <section id="budva-treatment-menu" aria-labelledby="budva-menu-title" className="scroll-mt-24 bg-white py-16 md:py-24">
          <div className="container-page grid items-start gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
            <div>
              <p className="label">VIVUM · Planned Budva launch</p>
              <h2 id="budva-menu-title" className="display-m mt-4 max-w-[15ch]">Proposed individual treatments</h2>
              <p className="mt-5 max-w-md leading-relaxed">Prices, opening details and availability are subject to VIVUM approval. Shirodhara and Pizhichil also require approval for specialist delivery.</p>
            </div>
            <div className="overflow-hidden rounded-xl border border-navy/15 bg-white">
              <table aria-labelledby="budva-menu-title" className="w-full text-left text-sm tabular-nums sm:text-base">
                <thead className="border-b border-navy/15 bg-cream text-xs sm:text-sm">
                  <tr>
                    <th scope="col" className="px-3 py-4 font-semibold sm:px-5">Treatment</th>
                    <th scope="col" className="py-4 pr-2 font-semibold sm:pr-5">Duration</th>
                    <th scope="col" className="py-4 pr-3 text-right font-semibold sm:pr-5">Proposed price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {proposedBudvaTreatments.map((item) => (
                    <tr key={item.name}>
                      <th scope="row" className="px-3 py-3 font-medium sm:px-5">{item.name}</th>
                      <td className="pr-2 whitespace-nowrap sm:pr-5">{item.duration} min</td>
                      <td className="py-3 pr-3 text-right font-semibold whitespace-nowrap sm:pr-5">
                        {euro.format(item.price)}
                        {item.perPerson && <span className="block text-xs font-normal">per person</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
