import type { Content } from "@/content";
import { withPrices, type CatalogueBlock } from "@/lib/catalogue";
import { Inline } from "./Inline";

/** Renders the catalogue's content blocks. The page header (kicker, h1, lead) is rendered by the page itself. */
export function Blocks({ blocks, c }: { blocks: CatalogueBlock[]; c: Content }) {
  const t = (s: string) => withPrices(s, c);
  return (
    <div className="space-y-6 text-base leading-relaxed text-[#333]">
      {blocks.filter((b) => !["kicker", "h1", "lead"].includes(b.type)).map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} className="!mt-14 border-t border-[#e8e6e3] pt-8 text-2xl leading-tight font-medium text-[#111] md:text-3xl">{b.text}</h2>;
          case "p":
            return <p key={i} className="max-w-3xl"><Inline text={t(b.text ?? "")} /></p>;
          case "note":
            return <p key={i} className="max-w-3xl border-l-2 border-black pl-4 text-sm text-[#666]"><Inline text={t(b.text ?? "")} /></p>;
          case "callout":
            return (
              <aside key={i} className="max-w-3xl border border-[#e8e6e3] p-6">
                {b.title && <p className="font-medium text-navy">{b.title}</p>}
                <p className={b.title ? "mt-2" : ""}><Inline text={t(b.text ?? "")} /></p>
              </aside>
            );
          case "bullets":
            return (
              <ul key={i} className="max-w-3xl list-disc space-y-2 pl-5 marker:text-black">
                {b.items?.map((it, j) => <li key={j}><Inline text={t(it)} /></li>)}
              </ul>
            );
          case "steps":
            return (
              <ol key={i} className="max-w-3xl space-y-3">
                {b.items?.map((it, j) => (
                  <li key={j} className="flex gap-4"><span className="mt-0.5 text-xs font-medium text-[#666] tabular-nums">0{j + 1}</span><span><Inline text={t(it)} /></span></li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto border border-[#e8e6e3]">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <thead className="bg-neutral-50 text-[#111]">
                    <tr>{b.head?.map((h, j) => <th key={j} scope="col" className="px-4 py-3 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows?.map((r, j) => (
                      <tr key={j} className="border-t border-line align-top">
                        {r.map((cell, k) => <td key={k} className="px-4 py-3"><Inline text={t(cell)} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
