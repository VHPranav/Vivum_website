// Seeds every section document from the static content in src/content/en.
// Usage: SANITY_WRITE_TOKEN=… npx tsx cms/seed.mts [--force]
// New documents are created. Existing documents only get fields they are missing (so newly added
// copy appears in the Studio) and editors' values are never overwritten. --force replaces everything.
import { createClient } from "@sanity/client";
import { enSections, sectionId } from "../src/content/sections";
import { encode } from "./shape";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "lflok4yt";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_WRITE_TOKEN;
if (!token) { console.error("Set SANITY_WRITE_TOKEN (Editor token from sanity.io/manage → API → Tokens)."); process.exit(1); }
const force = process.argv.includes("--force");

const client = createClient({ projectId, dataset, token, apiVersion: "2025-02-19", useCdn: false });
const ids = Object.keys(enSections).map((n) => sectionId(n, "en"));
const existing = new Map((await client.fetch<Record<string, unknown>[]>(`*[_id in $ids]`, { ids })).map((d) => [d._id as string, d]));

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
/** Paths (and values) present in `want` but absent in `have`. Arrays count as present when they exist. */
function missing(want: unknown, have: unknown, path: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (!isObj(want)) return out;
  for (const [k, v] of Object.entries(want)) {
    if (k.startsWith("_")) continue;
    const here = isObj(have) ? have[k] : undefined;
    if (here === undefined || here === null) out[path ? `${path}.${k}` : k] = v;
    else if (isObj(v)) Object.assign(out, missing(v, here, path ? `${path}.${k}` : k));
  }
  return out;
}

let tx = client.transaction();
let created = 0, filled = 0;
for (const [name, content] of Object.entries(enSections)) {
  const _id = sectionId(name, "en");
  const body = encode(content, [name]) as Record<string, unknown>;
  const current = existing.get(_id);
  if (!current || force) {
    tx = tx.createOrReplace({ _id, _type: `section_${name}`, ...body });
    console.log(force && current ? "replace" : "create ", name); created++;
  } else {
    const add = missing(body, current, "");
    if (Object.keys(add).length) { tx = tx.patch(_id, (p) => p.set(add)); console.log("fill   ", name, `(+${Object.keys(add).length})`); filled++; }
    else console.log("ok     ", name);
  }
}
if (created || filled) await tx.commit();
console.log(`${created} created/replaced, ${filled} filled in ${projectId}/${dataset}`);
