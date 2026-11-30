import Image from "next/image";
import { consulting } from "@/content/en/consulting";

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
      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-xl bg-[#f1f0ec] p-6 md:p-8">
          <h3 className="text-2xl font-medium">Business Process Scan</h3>
          <p className="mt-3">For teams that need to find where work stalls or gets repeated. We review how work moves between teams and rank opportunities for improvement.</p>
          <p className="mt-3">Depending on scope, you receive a diagnostic report, current process maps and a prioritised improvement roadmap. Typical duration is 2–4 weeks, with a fixed fee for the agreed diagnostic scope.</p>
        </article>
        <article className="rounded-xl bg-[#f1f0ec] p-6 md:p-8">
          <h3 className="text-2xl font-medium">AI Maturity Assessment</h3>
          <p className="mt-3">For leaders deciding where to use AI and what controls they need. We review current use, assess readiness and identify opportunities and risks.</p>
          <p className="mt-3">You receive a readiness report, risk map and prioritised roadmap. AI modules typically run 2–8 weeks, with a fixed fee per agreed module.</p>
        </article>
      </div>
      <div className="grid gap-8 border-t border-line pt-10 sm:grid-cols-[10rem_1fr]">
        <Image src="/images/team-sandra-studio-hq.webp" alt="" width={160} height={200} className="aspect-[4/5] w-40 object-cover" />
        <div>
          <h3 className="text-2xl font-medium">{consulting.people.name}</h3>
          <p className="mt-2">{consulting.people.role}</p>
          <p className="mt-4 max-w-xl">Focus areas include business processes, strategy and performance, governance and responsible AI.</p>
        </div>
      </div>
    </section>
  );
}
