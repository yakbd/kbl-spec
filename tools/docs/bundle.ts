// The shape of llm/kbl-docs.json, the documentation of the format as one JSON file (format "kbl-docs/1"). Its JSON
// Schema, llm/kbl-docs.schema.json, is generated from this zod schema; tools/gen-docs.ts checks the bundle against
// both. A new member is added as optional; a change that breaks a reader makes "kbl-docs/2".
import * as z from "zod";

export const bundleSchemaId = "https://yakbd.github.io/spec/kbl-docs.schema.json";

const url = z.url().meta({ description: "An absolute URL." });

const Section = z
  .strictObject({
    id: z.string().meta({ description: "Stable id: the website path and the anchor of the section's heading (`spec/format#8-keys`); the path alone for the text before the first H2." }),
    kind: z.enum(["spec", "reference", "target", "coverage", "compatibility"]).meta({ description: "spec: SPEC.md (normative); reference: a generated reference page; target: the build rules of a target; coverage: what an import format covers; compatibility: COMPATIBILITY.md." }),
    document: z.string().meta({ description: "The file in the kbl-spec repository (`SPEC.md`, `targets/windows.md`, `reference/keys.md`)." }),
    title: z.string().meta({ description: "The heading of the section, as plain text." }),
    url: url.meta({ description: "The section on the website." }),
    mdUrl: url.meta({ description: "The Markdown copy of the whole page on the website." }),
    headings: z
      .array(z.strictObject({ level: z.int().min(1).max(6), title: z.string(), url }).meta({ description: "A heading inside the section." }))
      .meta({ description: "The headings inside the section, in order." }),
    specRefs: z.array(z.string()).meta({ description: "The section numbers it holds, as the `spec` lists of `fields` name them (`SPEC.md §8`, `SPEC.md §8.1`)." }),
    schemaPointers: z.array(z.string()).meta({ description: "The `fields` (by `pointer`) whose `spec` names one of `specRefs`; for a reference page, the fields it documents." }),
    markdown: z.string().meta({ description: "The Markdown of the section, links made absolute." }),
  })
  .meta({ description: "One H2 section of a document." });

const Example = z
  .strictObject({
    json: z.unknown().meta({ description: "The value." }),
    valid: z.boolean().meta({ description: "true: the schema accepts it at this position; false: it rejects it (a common mistake)." }),
    note: z.string().optional().meta({ description: "For an invalid example, the rule it breaks; otherwise which alternative it shows." }),
  })
  .meta({ description: "An example value, checked against the schema at this position." });

const Field = z
  .strictObject({
    pointer: z.string().meta({ description: "JSON Pointer of the node in `schema` (`#/$defs/Key/properties/output`)." }),
    path: z.string().meta({ description: "Where it is in a file: `.name` a property, `[]` an array item, `.*` the value of any key of a map (`keys.*.output`). A type documented once under its own name has that name as its path (`MarkedText`, `MarkedText[].marker`)." }),
    paths: z.array(z.string()).optional().meta({ description: "Every path at which this node applies, `path` first." }),
    usedBy: z.array(z.string()).optional().meta({ description: "For a type: the paths of the fields that use it." }),
    kind: z.enum(["property", "item", "value", "type"]).meta({ description: "property: a member of an object; item: an array item; value: a map value; type: a type documented under its own name." }),
    page: z.string().meta({ description: "The id of the reference page that documents it." }),
    url: url.meta({ description: "Its heading on the reference page." }),
    type: z.string().meta({ description: "The type in words (`array of Id`, `map from PositionId to Binding`)." }),
    required: z.boolean().optional().meta({ description: "For a property: whether its object must have it." }),
    default: z.unknown().optional().meta({ description: "The schema's default, when it states one (most defaults are rules described in `doc`)." }),
    enum: z.array(z.unknown()).optional().meta({ description: "The allowed values, when the schema lists them." }),
    const: z.unknown().optional().meta({ description: "The only allowed value." }),
    rules: z.array(z.string()).meta({ description: "The schema rules on the value, in words (patterns, bounds, required combinations)." }),
    oneOf: z
      .array(z.strictObject({ type: z.string(), rules: z.array(z.string()), description: z.string().optional() }))
      .optional()
      .meta({ description: "The alternatives of the value, when it is one of several shapes." }),
    description: z.string().meta({ description: "One line, as in the published schema." }),
    doc: z.string().optional().meta({ description: "Markdown: meaning, default, interactions, the cross-field rules of SPEC §19 that concern it." }),
    since: z.string().meta({ description: "The format version that added it." }),
    deprecated: z.literal(true).optional().meta({ description: "Still accepted, not to be written." }),
    spec: z
      .array(z.strictObject({ ref: z.string(), title: z.string(), url }))
      .meta({ description: "The sections that define it (`ref` as in `sections[].specRefs`)." }),
    examples: z.array(Example).meta({ description: "Every example of the field, valid and invalid." }),
    keyExamples: z.array(Example).optional().meta({ description: "For a map: example names of its keys (the schema's `propertyNames`), valid and invalid." }),
    knownValues: z.string().optional().meta({ description: "The id of its list of known values (`knownValues` of the bundle): labels for values; the schema decides what is valid." }),
    keyKnownValues: z.string().optional().meta({ description: "For a map: the id of the list of known values of its names." }),
    members: z.array(z.string()).optional().meta({ description: "The paths of its members, items or values that have a field of their own." }),
  })
  .meta({ description: "One documented position of a file, or a type documented under its own name." });

const FileExample = z
  .strictObject({
    id: z.string().meta({ description: "The file name without `.kbl.json`, with its folder (`examples/minimal-qwerty`)." }),
    title: z.string().meta({ description: "Its `metadata.name`." }),
    description: z.string().optional().meta({ description: "Its `metadata.description`." }),
    file: z.string().meta({ description: "The file in the kbl-spec repository." }),
    url: url.meta({ description: "Where the website shows it." }),
    json: z.unknown().meta({ description: "The whole file: a valid .kbl.json document." }),
    covers: z.array(z.string()).meta({ description: "The `path` of every field the file uses." }),
  })
  .meta({ description: "A complete example file, valid against the schema and the checker's rules." });

const LossKind = z
  .strictObject({
    kind: z.string().meta({ description: "The kind, as `onLoss.kinds` and a loss report name it (`general.layerOverlap`)." }),
    family: z.string().meta({ description: "The part before the dot." }),
    default: z.enum(["fatal", "error", "warning", "accept"]).meta({ description: "Its default policy; fatal: always an error." }),
    meaning: z.string().meta({ description: "When it is reported (Markdown)." }),
    url: url.meta({ description: "Its family on the onLoss reference page." }),
    source: url.meta({ description: "The document that defines it: SPEC §17.3, or the rule index of a target." }),
  })
  .meta({ description: "One loss kind." });

const KnownList = z
  .strictObject({
    title: z.string().meta({ description: "The list's title." }),
    url: url.meta({ description: "Its table on the reference page of known values." }),
    sources: z
      .array(z.strictObject({ name: z.string(), url: url.optional(), date: z.string().optional() }))
      .meta({ description: "Where the values and labels come from." }),
    values: z
      .array(z.strictObject({ value: z.union([z.string(), z.int()]), label: z.string(), tag: z.string().optional() }))
      .meta({ description: "The values in order, each with an English label and, for a language, its BCP 47 tag." }),
  })
  .meta({ description: "One list of known values." });

export const KblDocs = z
  .strictObject({
    $schema: z.literal(bundleSchemaId).meta({ description: "This schema." }),
    format: z.literal("kbl-docs/1").meta({ description: "The bundle format and its version." }),
    specVersion: z.string().meta({ description: "The .kbl.json format version documented (the newest, `0.5`)." }),
    schemaId: url.meta({ description: "The `$id` of the format's JSON Schema." }),
    schema: z.record(z.string(), z.unknown()).meta({ description: "The format's JSON Schema, as published at `schemaId`." }),
    sections: z.array(Section).meta({ description: "Every document, split at its H2 headings: SPEC.md, the reference pages, the target documents, the coverage documents, COMPATIBILITY.md." }),
    fields: z.array(Field).meta({ description: "Every documented position of a file, in the order of the reference." }),
    examples: z.array(FileExample).meta({ description: "Every complete example file." }),
    lossKinds: z.array(LossKind).meta({ description: "Every loss kind of SPEC §17.3 and every default-rule kind of the targets." }),
    knownValues: z.record(z.string(), KnownList).optional().meta({ description: "The lists of known values by id, as `fields[].knownValues` names them (also published as schema/<version>/kbl.known-values.json)." }),
  })
  .meta({
    title: ".kbl.json documentation bundle",
    description:
      "The documentation of the .kbl.json keyboard-layout format as one JSON file, for language models and tools: the specification and target documents as sections, every field of the schema with its documentation and examples, every example file, every loss kind.",
  });
export type KblDocs = z.infer<typeof KblDocs>;

/** The JSON Schema of the bundle (llm/kbl-docs.schema.json). */
export function bundleJsonSchema(): Record<string, unknown> {
  const s = z.toJSONSchema(KblDocs, { target: "draft-2020-12", unrepresentable: "throw", cycles: "throw" }) as Record<string, unknown>;
  const { $schema, ...rest } = s;
  return { $schema, $id: bundleSchemaId, ...rest };
}
