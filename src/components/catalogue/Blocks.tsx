import type { Content } from "@/content";
import { withPrices, type CatalogueBlock } from "@/lib/catalogue";

/** **bold** → <strong>; everything else is plain text (no raw HTML from the CMS is ever injected). */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? <strong key={i} className="font-semibold text-navy">{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/** Renders the catalogue's content blocks. The page header (kicker, h1, lead) is rendered by the page itself. */
export function Blocks({ blocks, c }: { blocks: CatalogueBlock[]; c: Content }) {
  const t = (s: string) => withPrices(s, c);
  return (
    <div className="space-y-6 text-base leading-relaxed text-ink/85">
      {blocks.filter((b) => !["kicker", "h1", "lead"].includes(b.type)).map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} className="display-m !mt-14 text-navy">{b.text}</h2>;
          case "p":
            return <p key={i} className="max-w-3xl"><Inline text={t(b.text ?? "")} /></p>;
          case "note":
            return <p key={i} className="max-w-3xl border-l-2 border-green-deep pl-4 text-sm text-muted"><Inline text={t(b.text ?? "")} /></p>;
          case "callout":
            return (
              <aside key={i} className="max-w-3xl rounded-xl bg-paper p-6">
                {b.title && <p className="font-medium text-navy">{b.title}</p>}
                <p className={b.title ? "mt-2" : ""}><Inline text={t(b.text ?? "")} /></p>
              </aside>
            );
          case "bullets":
            return (
              <ul key={i} className="max-w-3xl list-disc space-y-2 pl-5 marker:text-green-deep">
                {b.items?.map((it, j) => <li key={j}><Inline text={t(it)} /></li>)}
              </ul>
            );
          case "steps":
            return (
              <ol key={i} className="max-w-3xl space-y-3">
                {b.items?.map((it, j) => (
                  <li key={j} className="flex gap-4"><span className="mt-0.5 text-xs font-medium text-green-deep tabular-nums">0{j + 1}</span><span><Inline text={t(it)} /></span></li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <thead className="bg-paper text-navy">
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
