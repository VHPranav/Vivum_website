// Derives Sanity field definitions from the static content objects, and converts content to and
// from the shape Sanity stores (arrays of arrays become `{ cells }` rows; array members get _key/_type).
type Def = Record<string, unknown>;
const ID = /^[A-Za-z_][A-Za-z0-9_]*$/;

const humanize = (k: string) => k.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
const typeName = (path: string[]) => path.join("_").replace(/[^A-Za-z0-9_]/g, "_");
const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

function infer(samples: unknown[], path: string[]): Def {
  const vals = samples.filter((v) => v !== undefined && v !== null);
  if (!vals.length) return { type: "string" };
  if (vals.every((v) => typeof v === "string")) {
    const long = (vals as string[]).some((s) => s.length > 80 || s.includes("\n"));
    return long ? { type: "text", rows: 4 } : { type: "string" };
  }
  if (vals.every((v) => typeof v === "number")) return { type: "number" };
  if (vals.every((v) => typeof v === "boolean")) return { type: "boolean" };
  if (vals.every(Array.isArray)) {
    const items = (vals as unknown[][]).flat();
    if (!items.length || items.every((i) => typeof i === "string")) {
      return { type: "array", of: [infer(items, [...path, "item"])] };
    }
    if (items.every(Array.isArray)) {
      const cell = infer((items as unknown[][]).flat(), [...path, "cell"]);
      return { type: "array", of: [{ type: "object", name: typeName([...path, "_row"]).replace("__row", "__row"), fields: [{ name: "cells", title: "Cells", type: "array", of: [cell] }] }] };
    }
    if (items.every(isObj)) {
      return { type: "array", of: [{ ...objectDef(items as Record<string, unknown>[], [...path, "item"]), name: typeName([...path, "item"]) }] };
    }
    throw new Error(`Mixed array at ${path.join(".")}`);
  }
  if (vals.every(isObj)) return objectDef(vals as Record<string, unknown>[], path);
  throw new Error(`Mixed values at ${path.join(".")}`);
}

function objectDef(objs: Record<string, unknown>[], path: string[]): Def {
  const keys = [...new Set(objs.flatMap((o) => Object.keys(o)))];
  return {
    type: "object",
    fields: keys.map((k) => {
      if (!ID.test(k)) throw new Error(`Invalid field key "${k}" at ${path.join(".")}`);
      return { name: k, title: humanize(k), ...infer(objs.map((o) => o[k]), [...path, k]) };
    }),
  };
}

export function sectionFields(content: Record<string, unknown>, name: string): Def[] {
  return (objectDef([content], [name]).fields as Def[]);
}

/** Static content → Sanity document body. */
export function encode(v: unknown, path: string[]): unknown {
  if (Array.isArray(v)) {
    return v.map((item, i) => {
      if (Array.isArray(item)) return { _key: `r${i}`, _type: typeName([...path, "_row"]), cells: item };
      if (isObj(item)) return { _key: `k${i}`, _type: typeName([...path, "item"]), ...(encode(item, [...path, "item"]) as object) };
      return item;
    });
  }
  if (isObj(v)) return Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => [k, encode(x, [...path, k])]));
  return v;
}

/** Sanity document body → plain content (drops _key/_type, restores rows). */
export function decode(v: unknown): unknown {
  if (Array.isArray(v)) {
    return v.map((item) => (isObj(item) && typeof item._type === "string" && item._type.endsWith("__row") ? (item.cells as unknown[]) : decode(item)));
  }
  if (isObj(v)) return Object.fromEntries(Object.entries(v).filter(([k]) => !k.startsWith("_")).map(([k, x]) => [k, decode(x)]));
  return v;
}

/** Sanity values win; empty/missing ones fall back to the static copy. Arrays are replaced whole. */
export function overlay<T>(base: T, edited: unknown): T {
  if (edited === undefined || edited === null) return base;
  if (Array.isArray(base)) return (Array.isArray(edited) ? edited : base) as T;
  if (isObj(base) && isObj(edited)) {
    const out: Record<string, unknown> = { ...base };
    for (const k of Object.keys(base)) if (k in edited) out[k] = overlay(base[k], edited[k]);
    return out as T;
  }
  if (typeof base === "string") return (typeof edited === "string" && edited.trim() ? edited : base) as T;
  return (typeof edited === typeof base ? edited : base) as T;
}
