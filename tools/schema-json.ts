// The JSON Schema of each version, made from src/schema.ts in two forms:
//
//  - `published(v)`: the file `schema/<v>/kbl.schema.json` (tools/gen-schema.ts writes it). The documentation keys
//    of src/schema.ts (`docKeys`) are left out, so documentation can be improved after a version is released without
//    changing its frozen bytes.
//  - `annotated(v)`: the same schema with the documentation keys kept, and every schema node listed with its JSON
//    Pointer and the zod schema it was made from. The checker validates the examples with it (zod at the node, ajv at
//    the pointer of the published schema), and the reference generator reads the documentation from it.
//
// A use of a schema that has an `id` (a `$defs` entry) inherits its metadata in zod; in the JSON, the use site holds
// only the keys whose values differ from the entry's, next to its `$ref`. So the documentation of a property is its
// own keys, then those of the `$defs` entry it refers to.
import * as z from "zod";
import { schemas, type Version } from "../src/schema.ts";

/** The documentation keys of src/schema.ts that the published schema leaves out (src/AGENTS.md). */
export const docKeys = ["doc", "examples", "invalidExamples", "spec", "since", "knownValues"] as const;

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
export type Obj = { [key: string]: Json };

/** z.int() adds the safe-integer bounds ±(2^53-1); the format has no such bound, so the JSON Schema leaves them out. */
function dropSafeBounds(s: z.core.JSONSchema.BaseSchema) {
  if (s.type !== "integer") return;
  if (s.maximum === Number.MAX_SAFE_INTEGER) delete s.maximum;
  if (s.minimum === Number.MIN_SAFE_INTEGER) delete s.minimum;
}

/** Root keywords first, `$defs` last. */
function ordered(generated: Obj): Obj {
  const { $schema, $id, title, description, $defs, ...rest } = generated;
  return { $schema, $id, title, description, ...rest, $defs };
}

function toJSON(v: Version, override: (ctx: { zodSchema: z.core.$ZodTypes; jsonSchema: z.core.JSONSchema.BaseSchema }) => void) {
  return ordered(
    z.toJSONSchema(schemas[v], {
      target: "draft-2020-12",
      unrepresentable: "throw",
      cycles: "throw",
      override: (ctx) => override(ctx as never),
    }) as Obj,
  );
}

/** The published JSON Schema of version `v`, as an object. */
export function published(v: Version): Obj {
  return toJSON(v, ({ jsonSchema: s }) => {
    dropSafeBounds(s);
    for (const k of docKeys) delete (s as Record<string, unknown>)[k];
  });
}

/** The text of schema/<v>/kbl.schema.json: two-space JSON with a final newline. */
export const publishedText = (v: Version) => JSON.stringify(published(v), null, 2) + "\n";

/** One schema node of the annotated schema. */
export interface Node {
  /** JSON Pointer of the node in the schema (`/$defs/Key/properties/output`); "" is the root. */
  pointer: string;
  /** The node, documentation keys included. */
  json: Obj;
  /** The zod schema it was made from (for a property, possibly its `.optional()` wrapper); none for the JSON Schema
   * that src/schema.ts writes into .meta() itself (a `not`, the `required` lists under `anyOf`). */
  zod?: z.ZodType;
}

const MARK = "x-kbl-zod";
const escape = (seg: string) => seg.replaceAll("~", "~0").replaceAll("/", "~1");
/** Keywords whose value is a map from names to schemas, and those whose value is a list of schemas. */
const schemaMaps = new Set(["properties", "patternProperties", "$defs", "dependentSchemas"]);
const schemaLists = new Set(["anyOf", "oneOf", "allOf", "prefixItems"]);
const schemaValues = new Set(["items", "additionalProperties", "propertyNames", "not", "contains", "if", "then", "else", "unevaluatedProperties", "unevaluatedItems"]);

/** The JSON Schema of version `v` with its documentation keys, and every schema node with its pointer and zod schema. */
export function annotated(v: Version): { schema: Obj; nodes: Node[] } {
  const zods: z.ZodType[] = [];
  const schema = toJSON(v, ({ zodSchema, jsonSchema: s }) => {
    dropSafeBounds(s);
    (s as Record<string, unknown>)[MARK] = zods.push(zodSchema as unknown as z.ZodType) - 1;
  });
  const found = schemaNodes(schema).map(({ pointer, json }) => {
    const mark = json[MARK];
    delete json[MARK];
    return { pointer, json, mark };
  });
  const defs = new Map(found.map((n) => [n.pointer, n.mark]));
  const nodes: Node[] = found.map(({ pointer, json, mark: own }) => {
    let mark: Json | undefined = own;
    // a use of a $defs entry that adds no metadata is the entry's own zod schema: zod marks only the entry
    if (typeof mark !== "number" && typeof json.$ref === "string") mark = defs.get(json.$ref.replace(/^#/, ""));
    return { pointer, json, zod: typeof mark === "number" ? zods[mark] : undefined };
  });
  return { schema, nodes };
}

/** Every schema node of a JSON Schema with its JSON Pointer, in document order. Names in `properties` and the other
 * maps of names are never taken for keywords. */
export function schemaNodes(schema: Obj): { pointer: string; json: Obj }[] {
  const out: { pointer: string; json: Obj }[] = [];
  const visit = (n: Json, pointer: string) => {
    if (n === null || typeof n !== "object" || Array.isArray(n)) return;
    out.push({ pointer, json: n });
    for (const [k, val] of Object.entries(n)) {
      const p = `${pointer}/${escape(k)}`;
      if (schemaMaps.has(k) && val !== null && typeof val === "object" && !Array.isArray(val)) {
        for (const [name, sub] of Object.entries(val)) visit(sub, `${p}/${escape(name)}`);
      } else if (schemaLists.has(k) && Array.isArray(val)) {
        val.forEach((sub, i) => visit(sub, `${p}/${i}`));
      } else if (schemaValues.has(k)) {
        visit(val, p);
      }
    }
  };
  visit(schema, "");
  return out;
}
