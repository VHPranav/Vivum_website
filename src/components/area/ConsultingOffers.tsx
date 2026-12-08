import { outRiftMediaPartner } from "@/content/en/partners";
import { ConsultingExamples } from "./ConsultingExamples";
import Image from "next/image";
import { consulting } from "@/content/en/consulting";
import { featuredConsultingOffers, fractionalLeadershipOffer, processLedAiOffer } from "@/content/en/consulting-offers";
import { reviewMode } from "@/lib/site";
import { Arrow } from "@/components/ui/Kit";

export function ConsultingOffers() {
  return (
    <section id="services" aria-labelledby="consulting-offers" className="container-page scroll-mt-24 space-y-12 py-14 text-navy md:space-y-16 md:py-20">
      <header className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-12">
        <h2 id="consulting-offers" className="display-m">Executive advisory services</h2>
        <p className="max-w-xl leading-relaxed">Explore the services below and enquire from the offer that fits your needs. We confirm whether we can proceed and agree the scope before work begins.</p>
      </header>

      <div className="grid gap-4 md:gap-5">
        {consulting.services.categories.map((category) => {
          const offer = featuredConsultingOffers.find((item) => item.category === category.id);
          return (
            <article key={category.id} id={category.id} className="scroll-mt-24 rounded-xl border border-navy/15 bg-cream/45">
              <div className="grid gap-5 px-5 py-5 sm:px-7 md:grid-cols-[minmax(0,1fr)_minmax(0,0.48fr)] md:gap-8 md:py-6 lg:px-8">
                <div>
                  <h3 className="text-sm font-medium text-muted">{category.name}</h3>
                  {offer && (
                    <>
                      <h4 className="mt-2 text-2xl font-medium tracking-tight lg:text-3xl">{offer.name}</h4>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">{offer.audience}</p>
                      <p className="mt-3 max-w-2xl text-sm leading-relaxed">
                        <strong className="font-semibold">Expected outcome</strong> · {offer.outcome}
                      </p>
                    </>
                  )}
                </div>

                {offer && (
                  <div className="border-t border-navy/15 pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                    <dl className="grid grid-cols-2 gap-3 text-sm leading-snug md:grid-cols-1">
                      <div><dt className="text-xs font-medium text-muted">Timeline</dt><dd className="mt-1 font-medium">{offer.timing}</dd></div>
                      <div><dt className="text-xs font-medium text-muted">Fees</dt><dd className="mt-1">{offer.fee}</dd></div>
                    </dl>
                    <a href={`?interest=${offer.id}#enquiry`} aria-label={`Enquire about ${offer.name}`} className="mt-4 inline-flex min-h-11 items-center gap-3 rounded-full border border-navy/30 px-4 py-2 text-sm font-medium transition-colors hover:border-navy hover:bg-navy hover:text-white">
                      Enquire about this service <Arrow className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                )}
              </div>

              <details className="group border-t border-navy/15">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-sm font-medium transition-colors hover:text-azure sm:px-7 lg:px-8 [&::-webkit-details-marker]:hidden">
                  Scope, deliverables and other engagements
                  <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-navy/20 text-base leading-none motion-safe:transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="grid gap-6 px-5 pt-2 pb-6 text-sm leading-relaxed sm:px-7 md:grid-cols-2 md:gap-8 lg:px-8">
                  {offer && (
                    <dl className="space-y-3">
                      <div>
                        <dt className="font-semibold">How we work</dt>
                        <dd>
                          {offer.method}
                          {"steps" in offer && (
                            <ol className="mt-3 space-y-2">
                              {offer.steps.map((step) => (
                                <li key={step.title}>
                                  <strong className="font-medium">{step.title}.</strong> {step.body}
                                </li>
                              ))}
                            </ol>
                          )}
                        </dd>
                      </div>
                      {"assessmentAreas" in offer && (
                        <div>
                          <dt className="font-semibold">What we assess</dt>
                          <dd>
                            <ul className="mt-2 space-y-2">
                              {offer.assessmentAreas.map((area) => (
                                <li key={area.title}>
                                  <strong className="font-medium">{area.title}.</strong> {area.body}
                                </li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      )}
                      <div><dt className="font-semibold">What you receive</dt><dd>{offer.deliverables}</dd></div>
                      <div><dt className="font-semibold">Measures to agree at kickoff</dt><dd>{offer.measures}</dd></div>
                    </dl>
                  )}
                  <div>
                    <h4 className="font-semibold">Other engagements in this area</h4>
                    <p className="mt-1">{category.summary}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-gold">
                      {category.offers.filter((name) => name !== offer?.listedAs && name !== fractionalLeadershipOffer.listedAs).map((name) => <li key={name}>{name}</li>)}
                    </ul>
                    <p className="mt-3">{category.pricingBasis}</p>
                  </div>
                </div>
              </details>
              {category.id === "ai" && (
                <section id="process-led-ai-strategy" aria-labelledby="process-led-ai-title" className="scroll-mt-24 border-t border-navy/15 px-5 py-5 sm:px-7 md:py-6 lg:px-8">
                  <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.48fr)] md:gap-8">
                    <div>
                      <h4 id="process-led-ai-title" className="text-2xl font-medium tracking-tight">{processLedAiOffer.name}</h4>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">{processLedAiOffer.description}</p>
                    </div>
                    <div className="md:border-l md:border-navy/15 md:pl-6">
                      <a href={`?interest=${processLedAiOffer.id}#enquiry`} className="inline-flex min-h-11 items-center gap-3 rounded-full border border-navy/30 px-4 py-2 text-sm font-medium transition-colors hover:border-navy hover:bg-navy hover:text-white">
                        Enquire about the AI roadmap <Arrow className="h-4 w-4 shrink-0" />
                      </a>
                    </div>
                  </div>
                  <details className="group mt-4">
                    <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-3 text-sm font-medium transition-colors hover:text-azure [&::-webkit-details-marker]:hidden">
                      <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-navy/20 text-base motion-safe:transition-transform group-open:rotate-45">+</span>
                      Engagement steps and deliverables
                    </summary>
                    <div className="mt-3 grid gap-6 text-sm leading-relaxed md:grid-cols-2 md:gap-8">
                      <ol className="list-decimal space-y-2 pl-5">
                        {processLedAiOffer.steps.map((step) => (
                          <li key={step.title}><strong className="font-medium">{step.title}.</strong> {step.body}</li>
                        ))}
                      </ol>
                      <div>
                        <h5 className="font-semibold">What you receive</h5>
                        <ul className="mt-2 list-disc space-y-1 pl-5">
                          {processLedAiOffer.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
                        </ul>
                        <h5 className="mt-4 font-semibold">After the roadmap</h5>
                        <p className="mt-2">
                          Commission a Responsible AI Pilot for one priority process or engage VIVUM for ongoing oversight through the{" "}
                          <a href="#fractional-ai-transformation-officer" className="link-u font-medium">Fractional Chief AI &amp; Transformation Officer</a> service.
                        </p>
                      </div>
                    </div>
                  </details>
                </section>
              )}
              {category.id === "ai" && (
                <section id="fractional-ai-transformation-officer" aria-labelledby="fractional-ai-title" className="grid scroll-mt-24 gap-5 border-t border-navy/15 px-5 py-5 sm:px-7 md:grid-cols-[minmax(0,1fr)_minmax(0,0.48fr)] md:gap-8 md:py-6 lg:px-8">
                  <div>
                    <h4 id="fractional-ai-title" className="text-2xl font-medium tracking-tight">{fractionalLeadershipOffer.name}</h4>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">{fractionalLeadershipOffer.audience}</p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed">{fractionalLeadershipOffer.responsibilities}</p>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed">{fractionalLeadershipOffer.reporting}</p>
                  </div>
                  <div className="md:border-l md:border-navy/15 md:pl-6">
                    <p className="text-sm font-medium">{fractionalLeadershipOffer.commercialTerms}</p>
                    <a href={`?interest=${fractionalLeadershipOffer.id}#enquiry`} className="mt-4 inline-flex min-h-11 items-center gap-3 rounded-full border border-navy/30 px-4 py-2 text-sm font-medium transition-colors hover:border-navy hover:bg-navy hover:text-white">
                      Enquire about fractional leadership <Arrow className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </section>
              )}
            </article>
          );
        })}
      </div>

      <ConsultingExamples />

      {reviewMode && (
        <section id="digital-delivery" aria-labelledby="digital-delivery-title" className="scroll-mt-24">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-end md:gap-12">
            <h3 id="digital-delivery-title" className="text-2xl font-medium tracking-tight sm:text-3xl">Digital Solutions with Outrift Media</h3>
            <p className="max-w-xl text-sm leading-relaxed">{outRiftMediaPartner.summary} {outRiftMediaPartner.vivumRole} {outRiftMediaPartner.partnerRole}</p>
          </div>
          <ol className="mt-6 grid gap-4 border-y border-navy/15 md:grid-cols-3 md:gap-0 md:divide-x md:divide-navy/15">
            <li className="pt-5 md:py-5 md:pr-6"><h4 className="font-medium">Business assessment and design</h4><p className="mt-2 text-sm leading-relaxed">VIVUM assesses the business, sets the transformation priorities and defines process and technology requirements.</p></li>
            <li className="border-t border-navy/15 pt-4 md:border-t-0 md:p-5"><h4 className="font-medium">Technology delivery</h4><p className="mt-2 text-sm leading-relaxed">Outrift Media develops and implements the agreed solution, including integrations and technical handover where scoped.</p></li>
            <li className="border-t border-navy/15 pt-4 pb-5 md:border-t-0 md:py-5 md:pl-6"><h4 className="font-medium">Governance and performance</h4><p className="mt-2 text-sm leading-relaxed">Where agreed, VIVUM oversees implementation, reviews business acceptance and assesses performance against the agreed measures.</p></li>
          </ol>
          {outRiftMediaPartner.website && <a href={outRiftMediaPartner.website} className="link-u mt-5 mr-6 inline-flex min-h-11 items-center text-sm font-medium">Visit OutRift Media website</a>}
          <a href="?interest=digital#enquiry" className="link-u mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium">Discuss a digital project <Arrow className="h-4 w-4" /></a>
        </section>
      )}

      {reviewMode && (
        <section id="lead-consultant" aria-labelledby="lead-consultant-title" className="grid scroll-mt-24 grid-cols-[5rem_minmax(0,1fr)] items-center gap-4 rounded-xl border border-navy/15 bg-cream/45 p-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-8 sm:gap-y-4 sm:p-7 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-x-10 lg:p-8">
          <Image src="/images/team-sandra-studio-hq.webp" alt="" width={192} height={240} className="aspect-[4/5] w-full rounded-md object-cover sm:row-span-2" />
          <div className="self-center sm:self-end">
            <p className="label">Proposed biography · {consulting.people.approval}</p>
            <h3 id="lead-consultant-title" className="mt-2 text-xl font-medium tracking-tight sm:text-3xl">{consulting.people.name}</h3>
            <p className="mt-1 text-sm font-medium">{consulting.people.role}</p>
          </div>
          <div className="col-span-2 sm:col-span-1 sm:col-start-2 sm:self-start">
            <p className="max-w-2xl text-sm leading-relaxed">{consulting.people.bio}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed">{consulting.people.advisory}</p>
          </div>
        </section>
      )}
    </section>
  );
}
