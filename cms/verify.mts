import { isDeepStrictEqual } from "node:util";
import { enSections, sectionId } from "../src/content/sections";
import { decode } from "./shape";
const ids = Object.keys(enSections).map((n) => sectionId(n, "en"));
const url = new URL("https://lflok4yt.api.sanity.io/v2025-02-19/data/query/production");
url.searchParams.set("query", "*[_id in $ids]"); url.searchParams.set("$ids", JSON.stringify(ids));
const { result } = await (await fetch(url)).json();
let same = 0;
for (const d of result) { const n = d._id.slice(8, -3) as keyof typeof enSections; if (isDeepStrictEqual(JSON.parse(JSON.stringify(decode(d))), JSON.parse(JSON.stringify(enSections[n])))) same++; }
console.log(result.length, "docs readable anonymously;", same, "identical to static copy");
