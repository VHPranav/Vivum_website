import type { CatalogueBlock } from "@/lib/catalogue";

export type Section = { n: number; numbered: boolean; title: string; blocks: CatalogueBlock[] };

/** Split a page's content blocks into an intro (before the first h2) and h2 sections. Header blocks are skipped. */
export function splitBlocks(blocks: CatalogueBlock[]) {
  const intro: CatalogueBlock[] = [];
  const sections: Section[] = [];
  for (const b of blocks) {
    if (["kicker", "h1", "lead"].includes(b.type)) continue;
    if (b.type === "h2") {
      const m = /^(\d+)\.\s*(.*)$/.exec(b.text ?? "");
      sections.push({ n: m ? Number(m[1]) : sections.length + 1, numbered: !!m, title: m ? m[2] : (b.text ?? ""), blocks: [] });
    } else if (sections.length) sections.at(-1)!.blocks.push(b);
    else intro.push(b);
  }
  return { intro, sections };
}

/** Numbered service sections made only of text and bullets can be shown as an explorer. */
export function explorable(sections: Section[]) {
  return sections.length >= 2 && sections.every((s) => s.numbered && s.blocks.every((b) => ["p", "bullets", "callout", "note"].includes(b.type)));
}
