import { PartnerFeature } from "./PartnerFeature";
import { ConsultingMatcher } from "./ConsultingMatcher";
import { ConsultingDetail } from "./ConsultingDetail";
import { ConsultingTraining } from "./ConsultingTraining";
import { ConsultingExamples } from "./ConsultingExamples";
import { SplitLines } from "@/components/motion/Text";
import Image from "next/image";
import type { Content } from "@/content";
import { reviewMode } from "@/lib/site";
import { Arrow } from "@/components/ui/Kit";

const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";

function Toggle() {
  return <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center border border-navy/30 text-base leading-none motion-safe:transition-transform group-open:rotate-45">+</span>;
}

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 border-b border-line py-4 md:grid-cols-[8.5rem_minmax(0,1fr)] md:gap-6">
      <dt className={cap}>{k}</dt>
      <dd className="text-[0.8125rem] leading-relaxed">{children}</dd>
    </div>
  );
}

function Cta({ href, children, label }: { href: string; children: React.ReactNode; label?: string }) {
  return (
    <a href={href} aria-label={label} className="link-u group mt-6 inline-flex min-h-11 items-center gap-3 text-sm font-medium">
      {children} <Arrow className="h-4 w-4 shrink-0" />
    </a>
  );
}

export function ConsultingOffers({ content }: { content: Content }) {
  const { consulting } = content;
  const L = content.text.consultingLabels;
  const { outRiftMediaPartner, featuredConsultingOffers, fractionalLeadershipOffer, processLedAiOffer } = content.extras;
  return (
    <>
    <section id="services" aria-labelledby="consulting-offers" className="service-overview service-overview--orange scroll-mt-24 space-y-[8vw] px-5 py-[8vw] text-navy md:space-y-[6vw] md:px-[2.4vw] md:py-[7vw]">
      <header className="grid gap-10 md:grid-cols-2">
        <SplitLines as="p" className="max-w-[30rem] text-[1.25rem] leading-[1.3] font-medium md:text-[1.6rem]">
          Five service areas, one consistent way of working. Each can be contracted on its own; most clients start with a short, well-defined engagement. We confirm whether we can proceed and agree the scope before work begins.
        </SplitLines>
        <h2 id="consulting-offers" className="min-w-0 text-[clamp(2rem,9vw,3rem)] leading-[1.02] font-medium tracking-[-0.035em] md:text-[clamp(2rem,4.5vw,6.5rem)]">
          <SplitLines as="span" className="block">{L.serviceLine1}</SplitLines>
          <SplitLines as="span" className="block">{L.serviceLine2}</SplitLines>
        </h2>
      </header>

      <div>
        <div className="hidden grid-cols-12 border-b border-navy pb-3 text-[0.675rem] text-navy/50 md:grid">
          <span className="col-span-5">{L.colArea}</span>
          <span className="col-span-7">{L.colOffer}</span>
        </div>
        {consulting.services.categories.map((category) => {
          const offer = featuredConsultingOffers.find((item) => item.category === category.id);
          return (
            <article key={category.id} id={category.id} className="scroll-mt-24 border-b border-line py-8 md:py-10">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-10">
                <h3 className="text-[1.75rem] leading-[1.05] font-medium tracking-[-0.015em] md:col-span-5 md:max-w-[14ch] md:text-[clamp(1.5rem,0.6rem+1.6vw,2.25rem)]">{category.name}</h3>
                {offer && (
                  <div className="md:col-span-7">
                    <h4 className="text-[1.25rem] leading-tight font-medium tracking-[-0.01em]">{offer.name}</h4>
                    <p className="mt-2 max-w-[34rem] text-[0.8125rem] leading-snug text-navy/75">{offer.audience}</p>
                    <dl className="mt-5 border-t border-line text-[0.75rem]">
                      <Row k={L.expectedOutcome}>{offer.outcome}</Row>
                      <Row k="Timeline"><span className="font-bold">{offer.timing}</span></Row>
                      <Row k="Fees">{offer.fee}</Row>
                    </dl>
                    <Cta href={`?interest=${offer.id}#enquiry`} label={`${L.enquireNamed} ${offer.name}`}>{L.enquireService}</Cta>
                  </div>
                )}
              </div>

              <details className="group mt-8 border-t border-line">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium transition-colors hover:text-azure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
                  Scope, deliverables and other engagements
                  <Toggle />
                </summary>
                <div className="grid gap-8 pt-4 pb-4 text-sm leading-relaxed lg:grid-cols-12 lg:gap-x-10">
                  {offer && (
                    <dl className="lg:col-span-5">
                      <Row k={L.howWeWork}>
                        {offer.method}
                        {"steps" in offer && (
                          <ol className="mt-3 space-y-2">
                            {offer.steps.map((step) => (
                              <li key={step.title}><strong className="font-medium">{step.title}.</strong> {step.body}</li>
                            ))}
                          </ol>
                        )}
                      </Row>
                      {"assessmentAreas" in offer && (
                        <Row k={L.whatWeAssess}>
                          <ul className="space-y-2">
                            {offer.assessmentAreas.map((area) => (
                              <li key={area.title}><strong className="font-medium">{area.title}.</strong> {area.body}</li>
                            ))}
                          </ul>
                        </Row>
                      )}
                      <Row k={L.whatYouReceive}>{offer.deliverables}</Row>
                      <Row k={L.agreeAtKickoff}>{offer.measures}</Row>
                    </dl>
                  )}
                  <div className="lg:col-span-6 lg:col-start-7">
                    <h4 className={cap}>{L.otherEngagements}</h4>
                    <p className="mt-3">{category.summary}</p>
                    <ul className="mt-4 border-t border-navy">
                      {category.offers.filter((name) => name !== offer?.listedAs && name !== fractionalLeadershipOffer.listedAs).map((name) => <li key={name} className="border-b border-line py-3 text-[0.9375rem]">{name}</li>)}
                    </ul>
                    <p className="mt-4 text-[0.8125rem] text-navy/70">{category.pricingBasis}</p>
                  </div>
                </div>
              </details>

              {(category.id === "strategy" || category.id === "process") && <ConsultingDetail area={category.id} content={content} />}

              {category.id === "ai" && (
                <section id="process-led-ai-strategy" aria-labelledby="process-led-ai-title" className="mt-10 scroll-mt-24 border-t border-line pt-10">
                  <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-10">
                    <div className="lg:col-span-5">
                      <p className={cap}>{L.processLed}</p>
                      <h3 id="process-led-ai-title" className="mt-6 text-[clamp(1.75rem,1rem+1.8vw,2.75rem)] leading-[1] font-medium tracking-[-0.035em]">{processLedAiOffer.name}</h3>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                      <p className="max-w-[34rem] text-[1.0625rem] leading-relaxed text-navy/80">{processLedAiOffer.description}</p>
                      <Cta href={`?interest=${processLedAiOffer.id}#enquiry`}>{L.enquireRoadmap}</Cta>
                    </div>
                  </div>
                  <details className="group mt-8 border-t border-line">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium transition-colors hover:text-azure [&::-webkit-details-marker]:hidden">
                      Engagement steps and deliverables
                      <Toggle />
                    </summary>
                    <div className="grid gap-8 pt-4 text-sm leading-relaxed lg:grid-cols-12 lg:gap-x-10">
                      <ol className="border-t border-navy lg:col-span-5">
                        {processLedAiOffer.steps.map((step, i) => (
                          <li key={step.title} className="grid grid-cols-[2rem_minmax(0,1fr)] border-b border-line py-3"><span className="text-navy/50 tabular-nums">{String(i + 1).padStart(2, "0")}</span><span><strong className="font-medium">{step.title}.</strong> {step.body}</span></li>
                        ))}
                      </ol>
                      <div className="lg:col-span-6 lg:col-start-7">
                        <h4 className={cap}>{L.whatYouReceive}</h4>
                        <ul className="mt-3 border-t border-navy">
                          {processLedAiOffer.deliverables.map((deliverable) => <li key={deliverable} className="border-b border-line py-3 text-[0.9375rem]">{deliverable}</li>)}
                        </ul>
                        <h4 className={`${cap} mt-8`}>{L.afterRoadmap}</h4>
                        <p className="mt-3">
                          Commission a Responsible AI Pilot for one priority process or engage VIVUM for ongoing oversight through the{" "}
                          <a href="#fractional-ai-transformation-officer" className="link-u font-medium">{L.fractionalLinkText}</a> service.
                        </p>
                      </div>
                    </div>
                  </details>
                </section>
              )}
              {category.id === "ai" && (
                <section id="fractional-ai-transformation-officer" aria-labelledby="fractional-ai-title" className="mt-10 grid scroll-mt-24 gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-x-10">
                  <div className="lg:col-span-5">
                    <p className={cap}>{L.ongoing}</p>
                    <h3 id="fractional-ai-title" className="mt-6 text-[clamp(1.75rem,1rem+1.8vw,2.75rem)] leading-[1] font-medium tracking-[-0.035em]">{fractionalLeadershipOffer.name}</h3>
                    <p className="mt-5 max-w-[30rem] text-[1.0625rem] leading-relaxed text-navy/80">{fractionalLeadershipOffer.audience}</p>
                  </div>
                  <div className="lg:col-span-6 lg:col-start-7">
                    <dl className="border-t border-navy">
                      <Row k={L.responsibilities}>{fractionalLeadershipOffer.responsibilities}</Row>
                      <Row k={L.reporting}>{fractionalLeadershipOffer.reporting}</Row>
                      <Row k={L.terms}><span className="font-bold">{fractionalLeadershipOffer.commercialTerms}</span></Row>
                    </dl>
                    <Cta href={`?interest=${fractionalLeadershipOffer.id}#enquiry`}>{L.enquireFractional}</Cta>
                  </div>
                </section>
              )}
            </article>
          );
        })}
      </div>

      <div className="flex justify-end">
        <a href="#enquiry" className="inline-flex min-h-12 items-center bg-navy px-7 text-[0.825rem] font-medium text-white transition-colors hover:bg-navy/90">{L.discuss}</a>
      </div>
    </section>

    <ConsultingTraining content={content} />

    <ConsultingExamples content={content} />

    {reviewMode && (
      <section id="lead-consultant" aria-labelledby="lead-consultant-title" className="container-page scroll-mt-24 py-12 text-navy md:py-16">
        {/* Compact profile (16 Dec review 2.9): portrait and text side by side, stacked on mobile. */}
        <div className="grid items-start gap-6 border-t border-navy pt-10 sm:grid-cols-[11rem_1fr] sm:gap-8 lg:grid-cols-[13rem_1fr]">
          <div className="relative aspect-[4/5] w-36 overflow-hidden bg-cream sm:w-full">
            <Image src="/images/team-sandra-studio-hq.webp" alt={`Portrait of ${consulting.people.name}`} fill sizes="(min-width: 1024px) 208px, (min-width: 640px) 176px, 144px" className="object-cover object-[50%_20%]" />
          </div>
          <div className="max-w-2xl">
            <p className={cap}>{consulting.people.eyebrow}</p>
            <h3 id="lead-consultant-title" className="mt-3 text-[clamp(1.5rem,1rem+1.2vw,2.25rem)] leading-[1.1] font-medium tracking-[-0.03em] break-words">{consulting.people.name}</h3>
            <p className="mt-1.5 text-sm font-medium text-navy/80">{consulting.people.role}</p>
            <p className="mt-5 text-[1rem] leading-relaxed text-navy/80">{consulting.people.bio}</p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-navy/70">{consulting.people.advisory}</p>
          </div>
        </div>
      </section>
    )}
    <ConsultingMatcher content={content} />

    {reviewMode && <PartnerFeature partner={outRiftMediaPartner} id="digital-delivery" />}

    </>
  );
}
