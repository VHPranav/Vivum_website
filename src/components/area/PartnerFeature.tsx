import Image from "next/image";
import { Arrow } from "@/components/ui/Kit";
import { Frame } from "@/components/home/Frame";
import type { Partner } from "@/content/en/partners";

const line = "border-[#e8e6e3]";

/**
 * Featured partner on a division page, in the same framed column as the rest of the page:
 * identity and message on the left, verifiable facts and the project steps on the right.
 */
export function PartnerFeature({ partner, id }: { partner: Partner; id?: string }) {
  const profile = partner.profile;
  return (
    <Frame id={id} labelledBy={`${partner.id}-title`} innerClassName="text-[#111]">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col items-start gap-6 px-5 py-12 md:px-8 md:py-16">
          <p className="text-sm text-[#666]">{profile?.eyebrow ?? partner.role}</p>
          {partner.logo && (
            <span aria-hidden="true" className="relative block size-12">
              <Image src={partner.logo} alt="" fill sizes="48px" className="object-contain object-left" />
            </span>
          )}
          <h2 id={`${partner.id}-title`} className="heading-hero">{partner.name}</h2>
          <p className="max-w-[32rem] text-xl leading-snug font-medium">{partner.summary}</p>
          <p className="max-w-[32rem] text-[0.9375rem] leading-relaxed text-[#666]">{partner.vivumRole} {partner.partnerRole}</p>
          {partner.website && (
            <a href={partner.website} className="link-u group mt-2 inline-flex items-center gap-3 text-sm font-medium">
              Visit {partner.name} website
              <Arrow />
            </a>
          )}
        </div>

        <div className={`border-t lg:border-t-0 lg:border-l ${line}`}>
          {profile ? (
            <>
              <dl className="grid grid-cols-1 sm:grid-cols-2">
                {profile.facts.map((f, i) => (
                  <div key={f.k} className={`border-b px-5 py-7 md:px-6 ${line} ${i % 2 === 1 ? "sm:border-l" : ""}`}>
                    <dt className="text-[0.75rem] font-medium text-[#666]">{f.k}</dt>
                    <dd className="mt-2 text-[0.9375rem] leading-snug font-medium">{f.v}</dd>
                    {f.sub && <dd className="mt-1 text-[0.75rem] leading-snug text-[#666] [overflow-wrap:anywhere]">{f.sub}</dd>}
                  </div>
                ))}
              </dl>
              <div className="px-5 py-8 md:px-6">
                <h3 className="text-[0.75rem] font-medium text-[#666]">{profile.stepsLabel}</h3>
                <ol className={`mt-4 border-t ${line}`}>
                  {profile.steps.map((step, i) => (
                    <li key={step.name} className={`grid grid-cols-[1.5rem_minmax(0,1fr)_auto] items-baseline gap-x-3 border-b py-3.5 ${line}`}>
                      <span aria-hidden className={`size-[0.4375rem] rounded-full ${i === profile.steps.length - 1 ? "bg-green" : "bg-black"}`} />
                      <span className="text-[0.9375rem] leading-tight font-medium">{step.name}</span>
                      {step.time ? <span className="text-[0.8125rem] leading-tight text-[#666] tabular-nums">{step.time}</span> : <span aria-hidden />}
                    </li>
                  ))}
                </ol>
                <p className="mt-5 max-w-[36rem] text-[0.75rem] leading-relaxed text-[#666]">{profile.note}</p>
              </div>
            </>
          ) : (
            <dl>
              {[
                ["VIVUM", partner.vivumRole],
                [partner.name, partner.partnerRole],
              ].map(([k, v]) => (
                <div key={k} className={`border-b px-5 py-7 md:px-6 ${line}`}>
                  <dt className="text-[0.75rem] font-medium text-[#666]">{k}</dt>
                  <dd className="mt-2 text-lg leading-snug font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </Frame>
  );
}
