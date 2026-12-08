import Image from "next/image";
import { Arrow } from "@/components/ui/Kit";
import { Rise } from "@/components/motion/Rise";
import type { Partner } from "@/content/en/partners";

/**
 * Featured partner on a division page. One screen tall, sharp-edged and hairline-ruled:
 * identity and message on the left, verifiable facts and the process on the right.
 */
export function PartnerFeature({ partner, id }: { partner: Partner; id?: string }) {
  const profile = partner.profile;
  return (
    <section id={id} aria-labelledby={`${partner.id}-title`} className="flex min-h-svh scroll-mt-0 items-center bg-white py-20 text-navy md:py-24">
      <Rise className="container-page grid w-full gap-14 lg:grid-cols-12 lg:gap-x-10">
        <div data-rise className="flex flex-col justify-between gap-12 lg:col-span-5">
          <p className="label flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
            {profile?.eyebrow ?? partner.role}
          </p>
          <div>
            {partner.logo && (
              <span aria-hidden="true" className="relative mb-6 block size-14 md:size-16">
                <Image src={partner.logo} alt="" fill sizes="64px" className="object-contain object-left" />
              </span>
            )}
            <h2 id={`${partner.id}-title`} className="text-[clamp(3.25rem,1rem+7vw,8rem)] leading-[0.9] font-normal tracking-[-0.045em]">{partner.name}</h2>
            <p className="mt-8 max-w-[30rem] text-[1.375rem] leading-[1.25] font-medium tracking-[-0.015em]">{partner.summary}</p>
            <p className="mt-4 max-w-[30rem] text-[0.9375rem] leading-relaxed text-navy/75">{partner.vivumRole} {partner.partnerRole}</p>
          </div>
          {partner.website ? (
            <a href={partner.website} className="link-u group inline-flex items-center gap-3 self-start text-sm font-medium">
              Visit {partner.name} website
              <Arrow />
            </a>
          ) : (
            <span aria-hidden />
          )}
        </div>

        <div data-rise className="lg:col-span-6 lg:col-start-7">
          {profile ? (
            <>
              <dl className="grid grid-cols-1 border-t border-navy sm:grid-cols-2">
                {profile.facts.map((f, i) => (
                  <div key={f.k} className={`border-b border-line py-5 sm:pr-6 ${i % 2 === 1 ? "sm:border-l sm:pl-6" : ""}`}>
                    <dt className="text-[0.675rem] font-medium tracking-[0.02em] uppercase">{f.k}</dt>
                    <dd className="mt-2 text-[0.9375rem] leading-snug font-bold">{f.v}</dd>
                    {f.sub && <dd className="mt-1 text-[0.75rem] leading-snug text-navy/70 [overflow-wrap:anywhere]">{f.sub}</dd>}
                  </div>
                ))}
              </dl>
              <div className="mt-10">
                <h3 className="text-[0.675rem] font-medium tracking-[0.02em] uppercase">{profile.stepsLabel}</h3>
                <ol className="relative mt-4 border-t border-navy">
                  <span aria-hidden className="absolute top-[1.1rem] bottom-[1.1rem] left-[0.21rem] w-px bg-navy/30" />
                  {profile.steps.map((step, i) => (
                    <li key={step.name} className="relative grid grid-cols-[1.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 border-b border-line py-[0.7rem]">
                      <span aria-hidden className={`relative top-[-0.1rem] size-[0.4375rem] rounded-full ${i === profile.steps.length - 1 ? "bg-green" : "bg-navy"}`} />
                      <span className="text-[0.9375rem] leading-tight font-bold">{step.name}</span>
                      {step.time ? <span className="text-[0.8125rem] leading-tight text-navy/75 tabular-nums">{step.time}</span> : <span aria-hidden />}
                    </li>
                  ))}
                </ol>
                <p className="mt-5 max-w-[36rem] text-[0.75rem] leading-relaxed text-navy/65">{profile.note}</p>
              </div>
            </>
          ) : (
            <dl className="border-t border-navy">
              {[
                ["VIVUM", partner.vivumRole],
                [partner.name, partner.partnerRole],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-2 border-b border-line py-6 md:grid-cols-[10rem_1fr]">
                  <dt className="text-[0.675rem] font-medium tracking-[0.02em] uppercase">{k}</dt>
                  <dd className="text-xl leading-snug font-medium tracking-[-0.01em]">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </Rise>
    </section>
  );
}
