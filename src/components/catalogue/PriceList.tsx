import type { Content } from "@/content";
import { priceOf, PRICE_ON_REQUEST } from "@/lib/catalogue";

/** Price list from the CMS "prices" section as ruled rows. An empty price shows "Price on request". */
export function PriceList({ c }: { c: Content }) {
  return (
    <section id="prices" aria-labelledby="prices-title" className="scroll-mt-24 px-5 py-14 text-navy md:px-[2.4vw] md:py-[5vw]">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <p className="label flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />{c.text.catalogue.priceHeading} · EUR, excl. VAT</p>
          <h2 id="prices-title" className="sr-only">{c.prices.title}</h2>
          <p className="mt-6 max-w-sm text-[1.0625rem] leading-relaxed text-navy/75">{c.text.catalogue.pricesNote}</p>
        </div>
        <ul className="border-t border-navy lg:col-span-7">
          {c.prices.items.map((i, k) => {
            const price = priceOf(c, i.id);
            const set = price !== PRICE_ON_REQUEST;
            return (
              <li key={i.id} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-5 border-b border-line py-5 transition-colors hover:bg-mist md:px-3">
                <span className="text-[0.675rem] font-medium tracking-[0.02em] text-navy/45 tabular-nums">{String(k + 1).padStart(2, "0")}</span>
                <span className="text-[1.0625rem] leading-snug">{i.label}</span>
                <span className={set ? "text-[1.25rem] font-medium tabular-nums" : "text-[0.8125rem] text-navy/55"}>{price}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
