import { enSections, sectionNames, sectionId } from "../src/content/sections";
import { sectionFields } from "./shape";
import event from "./event-schema.mjs";

const label = (n: string) => n.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());

export const sectionTypes = sectionNames.map((name) => ({
  name: `section_${name}`,
  title: label(name),
  type: "document",
  fields: sectionFields(enSections[name] as Record<string, unknown>, name),
}));

export const schemaTypes = [...sectionTypes, event];
export { sectionNames, sectionId };
