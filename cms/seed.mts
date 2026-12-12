// Seeds (or re-seeds) every section document from the static content in src/content/en.
// Usage: SANITY_WRITE_TOKEN=… npx tsx cms/seed.mts [--force]
// Without --force, existing documents are left untouched so editors' changes are never overwritten.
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
const existing = new Set(await client.fetch<string[]>(`*[_id in $ids]._id`, { ids }));

let tx = client.transaction();
let n = 0;
for (const [name, content] of Object.entries(enSections)) {
  const _id = sectionId(name, "en");
  if (existing.has(_id) && !force) { console.log("skip  ", name); continue; }
  tx = tx.createOrReplace({ _id, _type: `section_${name}`, ...(encode(content, [name]) as object) });
  console.log("write ", name); n++;
}
if (n) await tx.commit();
console.log(`${n} section(s) written to ${projectId}/${dataset}`);
