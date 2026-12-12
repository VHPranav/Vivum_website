import { enSections } from "../src/content/sections";
import { sectionFields, encode, decode, overlay } from "./shape";
let ok = 0;
for (const [name, content] of Object.entries(enSections)) {
  const fields = sectionFields(content as Record<string, unknown>, name);
  const body = encode(content, [name]);
  const round = decode(JSON.parse(JSON.stringify(body)));
  if (JSON.stringify(overlay(content, round)) !== JSON.stringify(content)) throw new Error(`round-trip mismatch: ${name}`);
  console.log(name.padEnd(28), fields.length, "fields");
  ok++;
}
console.log(ok, "sections ok");
