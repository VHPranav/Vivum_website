import type { Content } from "@/content";
import { withPrices, type CatalogueBlock } from "@/lib/catalogue";
import { Inline } from "./Inline";
import { splitBlocks } from "./sections";

const cap = "text-[0.675rem] font-medium tracking-[0.02em] uppercase";
const heading = "text-[clamp(1.75rem,1rem+2.2vw,3rem)] leading-[1.02] font-normal tracking-[-0.035em] text-navy";
const TERM = /^\*\*(.+?)\*\*\s*[—–-]\s*(.*)$/;

function Block({ b, t }: { b: CatalogueBlock; t: (s: string) => string }) {
  switch (b.type) {
    case "p":
      return <p className="max-w-2xl text-[1.0625rem] leading-relaxed text-navy/80"><Inline text={t(b.text ?? "")} /></p>;
    case "note":
      return <p className="max-w-2xl border-l-2 border-green-deep pl-4 text-sm leading-relaxed text-navy/70"><Inline text={t(b.text ?? "")} /></p>;
    case "callout":
      return (
        <aside className="bg-navy p-6 text-white md:p-10">
          {b.title && <p className={`${cap} text-white/70`}>{b.title}</p>}
          <p className={`max-w-3xl text-[clamp(1.125rem,1rem+0.7vw,1.625rem)] leading-snug tracking-[-0.01em] ${b.title ? "mt-4" : ""} [&_strong]:text-white`}><Inline text={t(b.text ?? "")} /></p>
        </aside>
      );
    case "bullets": {
      const items = (b.items ?? []).map(t);
      const terms = items.map((x) => TERM.exec(x));
      if (terms.every(Boolean)) {
        return (
          <ul className="border-t border-line">
            {terms.map((m, j) => (
              <li key={j} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-x-8">
                <span className="text-[1.0625rem] font-medium text-navy">{m![1]}</span>
                <span className="text-[0.9375rem] leading-relaxed text-navy/75"><Inline text={m![2]} /></span>
              </li>
            ))}
          </ul>
        );
      }
      return (
        <ul className="border-t border-line">
          {items.map((it, j) => (
            <li key={j} className="flex gap-4 border-b border-line py-3.5 text-[0.9375rem] leading-relaxed text-navy/85">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-green-deep" />
              <span><Inline text={it} /></span>
            </li>
          ))}
        </ul>
      );
    }
    case "steps":
      return (
        <ol className="border-t border-line">
          {b.items?.map((it, j) => (
            <li key={j} className="flex gap-5 border-b border-line py-4 text-[0.9375rem] leading-relaxed text-navy/85">
              <span className={`${cap} mt-1 text-navy/50 tabular-nums`}>{String(j + 1).padStart(2, "0")}</span>
              <span><Inline text={t(it)} /></span>
            </li>
          ))}
        </ol>
      );
    case "table": {
      const head = b.head ?? [];
      return (
        <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
          {b.rows?.map((r, j) => {
            const title = t(r[0]).replace(/\*\*/g, "");
            const meta = r.length > 2 ? t(r[r.length - 1]) : "";
            const body = r.slice(1, r.length > 2 ? -1 : undefined).map(t);
            return (
              <li key={j} className="flex flex-col justify-between gap-6 bg-white p-6 text-navy md:p-8">
                <div>
                  <h3 className="text-[1.375rem] leading-tight tracking-[-0.02em]">{title}</h3>
                  {body.map((x, k) => <p key={k} className="mt-4 text-[0.9375rem] leading-relaxed text-navy/75"><Inline text={x} /></p>)}
                </div>
                {meta && (
                  <p className="border-t border-line pt-4 text-[0.9375rem]">
                    <span className={`block ${cap} text-navy/50`}>{head[head.length - 1]}</span>
                    <span className="mt-1 block font-medium"><Inline text={meta} /></span>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      );
    }
    default:
      return null;
  }
}

/** Content blocks as editorial rows: each h2 sits in a left column with its content on the right. */
export function ModernBlocks({ blocks, c, skipSections = false }: { blocks: CatalogueBlock[]; c: Content; skipSections?: boolean }) {
  const t = (s: string) => withPrices(s, c);
  const { intro, sections } = splitBlocks(blocks);
  return (
    <div>
      {intro.length > 0 && <div className="space-y-6 pb-10 md:pb-14">{intro.map((b, i) => <Block key={i} b={b} t={t} />)}</div>}
      {!skipSections && sections.map((s, i) => (
        <section key={i} aria-labelledby={`sec-${i}`} className="grid gap-6 border-t border-navy py-10 lg:grid-cols-12 lg:gap-x-10 md:py-14">
          <div className="lg:col-span-4">
            <p className={`${cap} text-navy/50`}>{String(s.numbered ? s.n : i + 1).padStart(2, "0")}</p>
            <h2 id={`sec-${i}`} className={`mt-4 ${heading}`}>{s.title}</h2>
          </div>
          <div className="space-y-6 lg:col-span-8">{s.blocks.map((b, j) => <Block key={j} b={b} t={t} />)}</div>
        </section>
      ))}
    </div>
  );
}

export { Block as ModernBlock };
