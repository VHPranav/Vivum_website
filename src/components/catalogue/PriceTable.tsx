import type { Content } from "@/content";
import { priceOf } from "@/lib/catalogue";

/** Price list from the CMS "prices" section. An empty price shows "Price on request". */
export function PriceTable({ c }: { c: Content }) {
  return (
    <section aria-labelledby="prices" className="container-page pb-4">
      <h2 id="prices" className="display-m text-navy">{c.prices.title}</h2>
      <div className="mt-6 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
          <thead className="bg-paper text-navy">
            <tr><th scope="col" className="px-4 py-3 font-medium">{c.text.catalogue.priceLabel}</th><th scope="col" className="px-4 py-3 font-medium">{c.text.catalogue.priceHeading} (EUR, excl. VAT)</th></tr>
          </thead>
          <tbody>
            {c.prices.items.map((i) => (
              <tr key={i.id} className="border-t border-line"><td className="px-4 py-3">{i.label}</td><td className="px-4 py-3 font-medium text-navy">{priceOf(c, i.id)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted">{c.text.catalogue.pricesNote}</p>
    </section>
  );
}
