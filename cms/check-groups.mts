import { sectionNames } from "../src/content/sections";
import { readFileSync } from "node:fs";
const cfg = readFileSync("sanity.config.ts", "utf8");
const groups = cfg.slice(cfg.indexOf("const GROUPS"), cfg.indexOf("export default"));
const listed = [...groups.matchAll(/"([A-Za-z]+)"/g)].map((m) => m[1]);
const missing = sectionNames.filter((n) => !listed.includes(n));
const dupes = sectionNames.filter((n) => listed.filter((x) => x === n).length > 1);
console.log("sections:", sectionNames.length, "| missing from studio sidebar:", missing, "| duplicated:", dupes);
