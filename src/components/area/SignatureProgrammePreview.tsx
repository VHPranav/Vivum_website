import Link from "next/link";
import { Arrow } from "@/components/ui/Kit";
import { proposedProgrammeDurations, proposedProgrammes } from "@/content/en/wellbeing-pathways";
import { localePath, type Locale } from "@/i18n/config";

const euro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function SignatureProgrammePreview({ locale }: { locale: Locale }) {
  return (
    <section id="signature-programmes" aria-labelledby="signature-title" className="scroll-mt-24 bg-cream/55 text-navy">
      <div className="bg-navy-deep py-14 text-white md:py-20">
        <div className="container-page grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <h2 id="signature-title" className="display-m max-w-[16ch]">Signature programme preview</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/85">
              Each proposed programme starts with a wellness assessment. Treatments and activities are tailored to the guest. Prices and availability are subject to VIVUM approval.
            </p>
          </div>
          <dl className="grid gap-6 border-t border-gold-soft/50 pt-6 sm:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <dt className="font-medium text-gold-soft">What’s included</dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/85">An initial assessment, a personalised schedule, selected treatments and activities, and a final review with guidance for continuing at home.</dd>
            </div>
            <div>
              <dt className="font-medium text-gold-soft">Accommodation and extras</dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/85">Accommodation and hotel meals are arranged separately. Ask VIVUM to confirm optional services and costs with your quote.</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="container-page py-12 md:py-16">
        <div className="overflow-hidden rounded-2xl border border-navy/15 bg-white">
          <div aria-hidden="true" className="hidden border-b border-navy/15 bg-cream px-7 py-4 text-sm font-semibold md:grid md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-8">
            <span>Programme and example activities</span>
            <div className="grid grid-cols-3 gap-3 text-right">
              {proposedProgrammeDurations.map((days) => <span key={days}>{days} days</span>)}
            </div>
          </div>
          <ul className="divide-y divide-navy/15">
            {proposedProgrammes.map((item) => (
              <li key={item.name} className="grid gap-4 px-5 py-5 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-center md:gap-8 md:px-7 md:py-6">
                <div>
                  <h3 className="text-lg leading-tight font-medium sm:text-xl">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{item.treatments}.</p>
                </div>
                <dl className="grid grid-cols-3 gap-3 rounded-lg bg-mist px-3 py-2.5 text-sm tabular-nums md:rounded-none md:bg-transparent md:p-0 md:text-right">
                  {proposedProgrammeDurations.map((days, index) => (
                    <div key={days}>
                      <dt className="text-xs md:sr-only">{days} days</dt>
                      <dd className="mt-0.5 whitespace-nowrap font-semibold md:mt-0 md:text-base">{euro.format(item.prices[index])}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-medium">
          <a href="#enquiry" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-navy px-5 py-2.5 text-white transition-colors hover:bg-navy-deep">
            Enquire about a VIVUM programme <Arrow className="h-4 w-4 shrink-0" />
          </a>
          <Link href={localePath(locale, "/wellbeing/ayush-montenegro#budva-treatment-menu")} className="link-u">
            See the proposed Budva treatment menu
          </Link>
        </div>
      </div>
    </section>
  );
}
