// Writes the generated documentation of the format from src/schema.ts and the documents of this repository
// (`npm run docs`):
//
//  - reference/<page>.md: the reference of every member, with its documentation keys and every example;
//  - llm/llms-full.txt: SPEC.md, the reference, the target and coverage documents and COMPATIBILITY.md as one Markdown file;
//  - llm/llms-small.txt: SPEC.md without its two long tables, and one line per member with one example;
//  - llm/kbl-docs.json: all of it as JSON (tools/docs/bundle.ts), and llm/kbl-docs.schema.json, its JSON Schema;
//  - reference/known-values.md and schema/<version>/kbl.known-values.json for every version: the lists of known values
//    (tools/known-values.ts).
//
// The pages and LLM files describe the newest version of src/schema.ts.
//
// With --check it writes nothing and fails when a file differs from what it would write (part of `npm test`), or
// when a check fails:
//  1. every documented schema node (doc, examples, invalidExamples, spec) is shown on a page;
//  2. no page has two headings with the same anchor;
//  3. every relative link of a page names an existing file and, with a #fragment, one of its headings;
//  4. every SPEC section a page documents links to that page;
//  5. every example (field and file) is on its page, in llms-full.txt and in the bundle; also counted node by node from
//     the annotated schema, so an example the model drops is found;
//  6. the bundle is accepted by its zod schema and by its JSON Schema;
//  7. coverage: every property has its own `doc` (a property that is only a `$ref` uses its `$defs` entry's), every
//     property and `$defs` entry at least one example, every page with an example its file. Until `strictCoverage`
//     is set the gaps are listed, not failed; `exempt` lists the nodes that need no documentation, with the reason.
//  8. the link check reads links outside code only: `[Vv](K)` in a code span or fenced code is no link.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { Ajv2020 } from "ajv/dist/2020.js";
import { buildModel, hasDocKeys, pages } from "./docs/model.ts";
import { bundle, documents, llmsFull, llmsSmall, pagePath, renderPages } from "./docs/render.ts";
import { bundleJsonSchema, KblDocs } from "./docs/bundle.ts";
import { compactJson, visibleJson } from "./docs/json-text.ts";
import { headings, readDoc, resolve, rewriteLinks, section } from "./docs/text.ts";
import { fieldLists, publishedListsText, readLists } from "./known-values.ts";
import { versions } from "../src/schema.ts";

/** Coverage gaps fail `npm test` once this is true. */
const strictCoverage = true;
/** Nodes (JSON Pointers of the annotated schema) that need no documentation of their own, each with the reason. */
const exempt: Record<string, string> = {};

const check = process.argv.includes("--check");
const errs: string[] = [];
const gaps: string[] = [];

const model = buildModel();
const { files: pageFiles, anchors, errors, losses } = renderPages(model);
errs.push(...errors);

// 1. every documented node is shown
for (const n of model.nodes.values()) {
  if (hasDocKeys(n.json) && !model.rendered.has(n.pointer)) errs.push(`#${n.pointer}: documentation keys on a node no page shows`);
}

// 3. links of the pages, and links of the other documents into the pages
const linked: [string, string][] = [...pageFiles, ...documents().filter((d) => !pageFiles.has(d.path)).map((d): [string, string] => [d.path, readDoc(d.path)])];
for (const [path, text] of linked) {
  rewriteLinks(text, (href) => {
    const r = resolve(path, href);
    if (!r) return href;
    const [target, frag] = r;
    if (!pageFiles.has(path) && !target.startsWith("reference/")) return href;
    const body = target === path ? text : pageFiles.get(target) ?? (existsSync(target) ? readDoc(target) : undefined);
    if (body === undefined) errs.push(`${path}: link to a missing file ${href}`);
    else if (frag && target.endsWith(".md") && !headings(body).some((h) => `#${h.slug}` === frag)) errs.push(`${path}: link to a missing heading ${href}`);
    return href;
  });
}

// 8. links in code are not links
{
  const seen: string[] = [];
  rewriteLinks("[a](x.md) `[Vv](K)` ``[b](`c`)`` [d](y.md#z) `\n```\n[e](f)\n```\n[g]: z.md\n`[h]: no.md`", (h) => (seen.push(h), h));
  if (seen.join(" ") !== "x.md y.md#z z.md") errs.push(`tools/docs/text.ts: rewriteLinks reads links in code: ${seen.join(" ")}`);
}

// 4. SPEC sections link to their page
for (const p of pages) {
  for (const ref of p.spec) {
    const num = ref.replace(/^SPEC\.md §/, "");
    const h = section("SPEC.md", num);
    if (!h) {
      errs.push(`${ref}: no such section`);
      continue;
    }
    const lines = readDoc("SPEC.md").split("\n");
    const next = headings(readDoc("SPEC.md")).find((x) => x.line > h.line && x.level <= h.level);
    const body = lines.slice(h.line, next ? next.line : lines.length).join("\n");
    if (!body.includes(`](${pagePath(p.id)}`)) errs.push(`SPEC.md §${num} does not link to its reference page ${pagePath(p.id)}`);
  }
}

// the texts of every document, the generated pages included
const texts = new Map<string, string>();
for (const d of documents()) texts.set(d.path, pageFiles.get(d.path) ?? readDoc(d.path));
const full = llmsFull(texts);
const small = llmsSmall(texts, model);
const docs = bundle(model, texts, anchors, losses);
const docsSchema = bundleJsonSchema();

// 5. every example is shown everywhere
const exampleTexts = (x: unknown) => "```json\n" + compactJson(x as never) + "\n```";
let nExamples = 0;
for (const e of model.entries) {
  const pageText = pageFiles.get(pagePath(e.page))!;
  const field = docs.fields.find((f) => f.pointer === "#" + e.pointer && f.path === e.path);
  for (const x of e.examples) {
    nExamples++;
    const t = exampleTexts(x.json);
    if (!pageText.includes(t)) errs.push(`${e.path}: an example is not on ${pagePath(e.page)}`);
    if (!full.includes(t)) errs.push(`${e.path}: an example is not in llms-full.txt`);
    if (!field?.examples.some((y) => JSON.stringify(y.json) === JSON.stringify(x.json) && y.valid === x.valid)) errs.push(`${e.path}: an example is not in the bundle`);
  }
}
// every example value of the annotated schema, node by node (the checker's count), whatever the model made of it
const shown = [...pageFiles.values()].join("\n");
const inBundle = new Set(docs.fields.flatMap((f) => [...f.examples, ...(f.keyExamples ?? [])].map((x) => `${x.valid}${JSON.stringify(x.json)}`)));
let nNodeExamples = 0;
for (const n of model.nodes.values()) {
  const values = [
    ...(Array.isArray(n.json.examples) ? n.json.examples.map((json) => ({ json, valid: true })) : []),
    ...(Array.isArray(n.json.invalidExamples) ? n.json.invalidExamples.map((it) => ({ json: (it as { json: unknown }).json, valid: false })) : []),
  ];
  for (const x of values) {
    nNodeExamples++;
    const t = exampleTexts(x.json);
    if (!shown.includes(t)) errs.push(`#${n.pointer}: example ${JSON.stringify(x.json).slice(0, 60)} is on no page`);
    if (!full.includes(t)) errs.push(`#${n.pointer}: example ${JSON.stringify(x.json).slice(0, 60)} is not in llms-full.txt`);
    if (!inBundle.has(`${x.valid}${JSON.stringify(x.json)}`)) errs.push(`#${n.pointer}: example ${JSON.stringify(x.json).slice(0, 60)} is not in the bundle`);
  }
}
const exampleFiles = [...readdirSync("examples").filter((f) => f.endsWith(".kbl.json")).map((f) => `examples/${f}`), ...(existsSync("examples/reference") ? readdirSync("examples/reference").filter((f) => f.endsWith(".kbl.json")).map((f) => `examples/reference/${f}`) : [])];
for (const f of exampleFiles) {
  const t = visibleJson(readFileSync(f, "utf8")).trimEnd();
  if (![...pageFiles.values()].some((p) => p.includes(t))) errs.push(`${f}: on no reference page`);
  if (!full.includes(t)) errs.push(`${f}: not in llms-full.txt`);
  if (!docs.examples.some((x) => x.file === f)) errs.push(`${f}: not in the bundle`);
}

// 6. the bundle against its schemas
{
  const parsed = KblDocs.safeParse(docs);
  if (!parsed.success) errs.push(`kbl-docs.json: zod: ${parsed.error.message.slice(0, 2000)}`);
  const ajv = new Ajv2020({ allErrors: true, strict: true, formats: { uri: true } }); // zod checks the URLs
  const validate = ajv.compile(docsSchema);
  if (!validate(docs)) errs.push(`kbl-docs.json: JSON Schema: ${ajv.errorsText(validate.errors).slice(0, 2000)}`);
}

// 7. coverage
for (const e of model.entries) {
  const where = `${e.path} (#${e.pointer})`;
  if (exempt[e.pointer]) continue;
  if (e.kind === "property" && !e.ownDoc) gaps.push(`${where}: no doc`);
  if ((e.kind === "property" || e.kind === "type") && !e.ownExamples) gaps.push(`${where}: no example`);
}
// every $defs entry, wherever it is shown (named type, inlined at a property, item, map value or branch)
for (const n of model.nodes.values()) {
  if (!/^\/\$defs\/[^/]+$/.test(n.pointer) || exempt[n.pointer]) continue;
  if (typeof n.json.doc !== "string") gaps.push(`#${n.pointer}: no doc`);
  if (!Array.isArray(n.json.examples) || n.json.examples.length === 0) gaps.push(`#${n.pointer}: no example`);
}
for (const p of pages) if (p.example && !existsSync(`examples/reference/${p.id}.kbl.json`)) gaps.push(`${pagePath(p.id)}: no examples/reference/${p.id}.kbl.json`);
for (const k of Object.keys(exempt)) if (!model.nodes.has(k)) errs.push(`exempt: ${k} is no documented node`);
if (strictCoverage) errs.push(...gaps);

// outputs
const outputs = new Map<string, string>(pageFiles);
outputs.set("llm/llms-full.txt", full);
outputs.set("llm/llms-small.txt", small);
outputs.set("llm/kbl-docs.json", visibleJson(JSON.stringify(docs, null, 1)) + "\n");
outputs.set("llm/kbl-docs.schema.json", JSON.stringify(docsSchema, null, 2) + "\n");
for (const v of versions) {
  const m = v === model.version ? model : buildModel(v);
  outputs.set(`schema/${v}/kbl.known-values.json`, publishedListsText(v, fieldLists([...m.nodes.values()]), readLists()));
}

let stale = 0;
for (const [path, text] of outputs) {
  if (check) {
    const committed = existsSync(path) ? readFileSync(path, "utf8") : undefined;
    if (committed !== text) {
      errs.push(`${path} is not what tools/gen-docs.ts generates; run \`npm run docs\` and commit the result`);
      stale++;
    }
  } else {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
  }
}
for (const dir of ["reference", "llm"]) {
  for (const f of existsSync(dir) ? readdirSync(dir) : []) if (!outputs.has(`${dir}/${f}`)) errs.push(`${dir}/${f} is not generated: delete it`);
}

const kb = (s: string) => `${Math.round(Buffer.byteLength(s) / 1024)} kB ≈ ${Math.round(Buffer.byteLength(s) / 4000)}k tokens`;
// the gaps are listed by `npm run docs`; `npm test` only counts them until coverage is strict
for (const g of strictCoverage || check ? [] : gaps) console.log("GAP", g);
for (const e of errs) console.log("ERROR", e);
console.log(
  `${check ? "checked" : "wrote"} ${outputs.size} files: ${pageFiles.size} reference pages, ${model.entries.length} fields, ${nNodeExamples} field examples in the schema (${nExamples} shown at their fields), ${exampleFiles.length} example files, ${losses.length} loss kinds; llms-full.txt ${kb(full)}, llms-small.txt ${kb(small)}, kbl-docs.json ${kb(outputs.get("llm/kbl-docs.json")!)}; ${gaps.length} coverage gap(s)${strictCoverage ? "" : " (listed, not failed)"}, ${errs.length} error(s)`,
);
if (errs.length > 0) process.exit(1);
//  8. the link check reads links only outside code: a regular expression such as `[Vv](K)` in a code span or in fenced
//     code is no link.
