import Image from "next/image";
import { consulting } from "@/content/en/consulting";
import { featuredConsultingOffers } from "@/content/en/consulting-offers";
import { reviewMode } from "@/lib/site";
import { Arrow } from "@/components/ui/Kit";

export function ConsultingOffers() {
  return (
    <section id="services" aria-labelledby="consulting-offers" className="container-page scroll-mt-24 space-y-12 py-16 md:py-24">
      <div>
        <h2 id="consulting-offers" className="display-m text-navy">Executive advisory services</h2>
        <p className="mt-4 max-w-2xl text-lg">Explore what each engagement covers, what your team receives and how fees are agreed.</p>
      </div>
      <div className="divide-y divide-line border-y border-line">
        {consulting.services.categories.map((category) => {
          const offer = featuredConsultingOffers.find((item) => item.category === category.id);
          return (
            <article key={category.id} id={category.id} className="scroll-mt-24 py-7 text-navy md:py-9">
              <h3 className="text-lg font-medium md:text-xl">{category.name}</h3>
              {offer && (
                <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:gap-8">
                  <div>
                    <h4 className="text-2xl font-medium">{offer.name}</h4>
                    <p className="mt-2 max-w-xl leading-relaxed">{offer.audience}</p>
                  </div>
                  <div className="rounded-lg bg-paper p-4 text-sm leading-relaxed">
                    <p className="font-medium">{offer.timing}</p>
                    <p className="mt-1">{offer.fee}</p>
                    <a href="#enquiry" className="link-u mt-3 inline-flex items-center gap-2 font-medium">
                      Enquire about {offer.name}<Arrow className="h-4 w-4 shrink-0" />
                    </a>
                  </div>
                </div>
              )}
              <details className="group mt-5">
                <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-sm text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="inline-block group-open:rotate-45">+</span>
                  Scope, deliverables and other engagements
                </summary>
                <div className="mt-5 grid gap-6 border-t border-line pt-5 text-sm leading-relaxed md:grid-cols-2 md:gap-8">
                  {offer && (
                    <dl className="space-y-3">
                      <div><dt className="font-medium">How we work</dt><dd>{offer.method}</dd></div>
                      <div><dt className="font-medium">What you receive</dt><dd>{offer.deliverables}</dd></div>
                      <div><dt className="font-medium">Expected outcome</dt><dd>{offer.outcome}</dd></div>
                    </dl>
                  )}
                  <div>
                    <h4 className="font-medium">Other engagements in this area</h4>
                    <p className="mt-1">{category.summary}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-5">
                      {category.offers.filter((name) => name !== offer?.listedAs).map((name) => <li key={name}>{name}</li>)}
                    </ul>
                    <p className="mt-3">{category.pricingBasis}</p>
                  </div>
                </div>
              </details>
            </article>
          );
        })}
      </div>
      {reviewMode && (
        <section id="digital-delivery" aria-labelledby="digital-delivery-title" className="scroll-mt-24 rounded-2xl bg-paper p-5 text-navy sm:p-8">
          <h3 id="digital-delivery-title" className="text-2xl font-medium">Digital Solutions with Outrift Media</h3>
          <p className="mt-3 max-w-2xl">Proposed VIVUM–Outrift delivery model for client review. The scope and fees are agreed for each engagement.</p>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            <li><h4 className="font-medium">Business assessment and design</h4><p className="mt-2 text-sm">VIVUM assesses the business, sets the transformation priorities and defines process and technology requirements.</p></li>
            <li><h4 className="font-medium">Technology delivery</h4><p className="mt-2 text-sm">Outrift Media develops and implements the agreed solution, including integrations and technical handover where scoped.</p></li>
            <li><h4 className="font-medium">Governance and performance</h4><p className="mt-2 text-sm">Where agreed, VIVUM oversees implementation, reviews business acceptance and assesses performance against the agreed measures.</p></li>
          </ol>
          <a href="#enquiry" className="link-u mt-6 inline-block text-sm font-medium">Discuss a digital project</a>
        </section>
      )}
      <section id="lead-consultant" aria-labelledby="lead-consultant-title" className="grid scroll-mt-24 gap-8 border-t border-line pt-10 sm:grid-cols-[10rem_1fr]">
        <Image src="/images/team-sandra-studio-hq.webp" alt="" width={160} height={200} className="aspect-[4/5] w-40 rounded-lg object-cover" />
        <div>
          <p className="label">Lead consultant</p>
          <h3 id="lead-consultant-title" className="mt-2 text-2xl font-medium">{consulting.people.name}</h3>
          <p className="mt-2">{consulting.people.role}</p>
          {reviewMode && <p className="mt-4 max-w-2xl">Profile for review. {consulting.people.bio}</p>}
          <ul aria-label="Areas of expertise" className="mt-4 flex max-w-2xl flex-wrap gap-2">
            {consulting.people.focus.map((area) => <li key={area} className="rounded-full border border-line px-3 py-1 text-sm">{area}</li>)}
          </ul>
        </div>
      </section>
    </section>
  );
}
