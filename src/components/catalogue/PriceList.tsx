import type { Content } from "@/content";
import { priceOf, PRICE_ON_REQUEST } from "@/lib/catalogue";
import { Frame, FrameHead } from "@/components/home/Frame";

/** Price list from the CMS "prices" section as ruled rows. An empty price shows "Price on request". */
export function PriceList({ c }: { c: Content }) {
  return (
    <Frame id="prices" labelledBy="prices-title" innerClassName="text-[#111]">
      <FrameHead id="prices-title" title={c.prices.title} body={`${c.text.catalogue.pricesNote} (${c.text.catalogue.priceHeading} · EUR, excl. VAT)`} />
      <ul className="border-t border-[#e8e6e3]">
        {c.prices.items.map((i) => {
          const price = priceOf(c, i.id);
          const set = price !== PRICE_ON_REQUEST;
          return (
            <li key={i.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 border-b border-[#e8e6e3] px-5 py-5 transition-colors hover:bg-neutral-50 md:px-8">
              <span className="text-[1.0625rem] leading-snug">{i.label}</span>
              <span className={set ? "text-[1.25rem] font-medium tabular-nums" : "text-[0.8125rem] text-[#666]"}>{price}</span>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}
