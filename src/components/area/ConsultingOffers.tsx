import Image from "next/image";
import { consulting } from "@/content/en/consulting";
import { featuredConsultingOffers } from "@/content/en/consulting-offers";
import { reviewMode } from "@/lib/site";

export function ConsultingOffers() {
  return (
    <section id="services" aria-labelledby="consulting-offers" className="container-page scroll-mt-24 space-y-12 py-16 md:py-24">
      <div>
        <h2 id="consulting-offers" className="display-m text-navy">Executive advisory services</h2>
        <p className="mt-4 max-w-2xl text-lg">Explore what each engagement covers, what your team receives and how fees are agreed.</p>
      </div>
      <div className="divide-y divide-line border-y border-line">
        {consulting.services.categories.map((category) => (
          <details key={category.id} id={category.id} className="scroll-mt-24 py-5">
            <summary className="cursor-pointer py-2 text-xl font-medium text-navy md:text-2xl">{category.name}</summary>
            <p className="my-4 max-w-3xl text-lg">{category.summary}</p>
            <div className="grid gap-8 pb-4 md:grid-cols-2">
              <div>
                <h3 className="font-medium">Who it helps</h3>
                <p className="mt-2">{category.whoNeedsIt} {category.problem}</p>
                <h3 className="mt-5 font-medium">Available engagements</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">{category.offers.map((offer) => <li key={offer}>{offer}</li>)}</ul>
                <h3 className="mt-5 font-medium">How we work</h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5">{category.approach.map((step) => <li key={step}>{step}</li>)}</ol>
              </div>
              <div>
                <h3 className="font-medium">What you receive</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5">{category.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
                <h3 className="mt-5 font-medium">Timing and fees</h3>
                <p className="mt-2">{category.duration}</p>
                <p className="mt-2">{category.pricingBasis}</p>
                <a href="#enquiry" className="link-u mt-4 inline-block font-medium text-navy">Discuss this service</a>
              </div>
            </div>
          </details>
        ))}
      </div>
      <section aria-labelledby="consulting-engagements">
        <h3 id="consulting-engagements" className="display-m text-navy">Explore individual engagements</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {featuredConsultingOffers.map((offer) => (
            <article key={offer.category} className="flex flex-col rounded-xl border border-line bg-paper p-5 text-navy sm:p-7">
              <h4 className="text-xl font-medium">{offer.name}</h4>
              <p className="mt-3 leading-relaxed">{offer.audience}</p>
              <dl className="mt-5 space-y-3 text-sm leading-relaxed">
                <div><dt className="font-medium">How we work</dt><dd>{offer.method}</dd></div>
                <div><dt className="font-medium">What you receive</dt><dd>{offer.deliverables}</dd></div>
                <div><dt className="font-medium">Expected outcome</dt><dd>{offer.outcome}</dd></div>
                <div><dt className="font-medium">Timing and fees</dt><dd>{offer.timing}. {offer.fee}.</dd></div>
              </dl>
              <a href="#enquiry" className="link-u mt-auto self-start pt-5 text-sm font-medium">Enquire about {offer.name}</a>
            </article>
          ))}
        </div>
      </section>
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
