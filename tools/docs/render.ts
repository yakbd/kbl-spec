// Renders the documentation model (tools/docs/model.ts) as the reference pages, the LLM files and the bundle.
// Everything here is deterministic: the same source gives the same bytes (no dates, no commit ids).
import { readdirSync, readFileSync, existsSync } from "node:fs";
import GithubSlugger from "github-slugger";
import { published, type Json, type Obj } from "../schema-json.ts";
import { schemaId, versions } from "../../src/schema.ts";

/** The version the documentation describes: the newest. */
const latest = versions[versions.length - 1];
import { compactJson, memberLines, oneLine, visibleJson } from "./json-text.ts";
import { entryAtPath, page, pages, usesOf, type Entry, type Example, type Model, type PageDef } from "./model.ts";
import { absoluteLinks, eachTextLine, headings, mdUrlOf, plain, plainFences, readDoc, resolve, specRef, urlOf } from "./text.ts";
import { bundleSchemaId, type KblDocs } from "./bundle.ts";
import { readLists, type KnownValuesFile } from "../known-values.ts";

export const pagePath = (id: string) => `reference/${id}.md`;
/** The generated page of the lists of known values (not a page of `pages`: it documents data, not members). */
export const knownValuesPath = "reference/known-values.md";
/** The layout DLL names Windows ships (a copy of yakbd-cli's list), shown on the known-values page. */
const dllNamesPath = "data/windows-dll-names.txt";
const listHeading = (l: KnownValuesFile) => `\`${l.id}\`: ${l.title}`;
const listAnchor = (l: KnownValuesFile) => new GithubSlugger().slug(plain(listHeading(l)));
let listsCache: Map<string, KnownValuesFile> | undefined;
/** The committed lists of known values by id. */
export const lists = () => (listsCache ??= new Map(readLists().map((l) => [l.id, l])));
const exampleFile = (id: string) => `examples/reference/${id}.kbl.json`;
/** The whole-file examples of a page: `<id>.kbl.json`, then `<id>-<more>.kbl.json` (unless that names another page). */
export function exampleFiles(id: string): string[] {
  const dir = "examples/reference";
  if (!existsSync(dir)) return [];
  const all = readdirSync(dir).filter((f) => f.endsWith(".kbl.json")).sort().map((f) => f.slice(0, -".kbl.json".length));
  const owner = (name: string) => pages.filter((p) => name === p.id || name.startsWith(p.id + "-")).sort((a, b) => b.id.length - a.id.length)[0]?.id;
  return all.filter((n) => owner(n) === id).sort((a, b) => (a === id ? -1 : b === id ? 1 : a < b ? -1 : 1)).map((n) => `${dir}/${n}.kbl.json`);
}

/** The documents of this repository that the LLM files and the bundle carry, in reading order, with their kind. */
/** The coverage documents (what each import format covers) are in the bundle only, to keep llms-full.txt shorter. */
/** RECIPES.md (procedures for language models) leads both LLM files; it is no section of the bundle (the bundle's
 *  section `kind` is a closed enum in kbl-docs/1). */
export function documents(): { path: string; kind: "recipes" | "spec" | "reference" | "target" | "coverage" | "compatibility"; full: boolean }[] {
  const targets = ["windows", "windows-install", "macos", "xkb", "android", "androidime", "ios", "chromeos", "keyman"];
  const coverage = readdirSync("coverage").filter((f) => f.endsWith(".md")).sort();
  return [
    { path: "RECIPES.md", kind: "recipes", full: true },
    { path: "SPEC.md", kind: "spec", full: true },
    ...pages.map((p) => ({ path: pagePath(p.id), kind: "reference" as const, full: true })),
    { path: knownValuesPath, kind: "reference", full: true },
    ...targets.map((t) => ({ path: `targets/${t}.md`, kind: "target" as const, full: true })),
    { path: "COMPATIBILITY.md", kind: "compatibility", full: true },
    ...coverage.map((c) => ({ path: `coverage/${c}`, kind: "coverage" as const, full: false })),
  ];
}

// ---------------------------------------------------------------------------------------------------------------
// loss kinds

export interface LossKind {
  kind: string;
  family: string;
  default: "fatal" | "error" | "warning" | "accept";
  meaning: string;
  /** For a default-rule kind (`macosDefault.layoutName`): the target document whose rule index defines it. */
  source: string;
}

/** The loss kinds of SPEC §17.3, and the default-rule kinds of each target's rule index, in that order. */
export function lossKinds(model: Model): LossKind[] {
  const out: LossKind[] = [];
  for (const m of readDoc("SPEC.md").matchAll(/^\| `([a-z][A-Za-z0-9]*)\.([a-z][A-Za-z0-9]*)` \| (\*\*fatal\*\*|accept|warning|error) \| (.*) \|$/gm)) {
    out.push({ kind: `${m[1]}.${m[2]}`, family: m[1], default: m[3] === "**fatal**" ? "fatal" : (m[3] as LossKind["default"]), meaning: m[4], source: "SPEC.md" });
  }
  const onLoss = model.schema.$defs as Obj;
  const kinds = (((onLoss.OnLoss as Obj).properties as Obj).kinds as Obj).propertyNames as Obj;
  const ruleFiles: Record<string, string[]> = { windows: ["targets/windows.md", "targets/windows-install.md"] };
  const rules = new Map<string, { decides: string; source: string }>();
  for (const k of (kinds.enum as string[]).filter((k) => /^[a-z]+Default\.[a-zA-Z]+$/.test(k))) {
    const [fam, rule] = k.split(".");
    const t = fam.slice(0, -"Default".length);
    for (const f of ruleFiles[t] ?? [`targets/${t}.md`]) {
      const index = /\n## 1\. Rule index\n([\s\S]*?)\n## /.exec(readDoc(f));
      for (const row of index?.[1].matchAll(/^\| ((?:`[a-zA-Z]+`(?:, )?)+) \| (.*?) \|/gm) ?? []) {
        for (const r of row[1].matchAll(/`([a-zA-Z]+)`/g)) if (!rules.has(`${t}.${r[1]}`)) rules.set(`${t}.${r[1]}`, { decides: row[2], source: f });
      }
    }
    const r = rules.get(`${t}.${rule}`);
    if (!r) throw new Error(`loss kind ${k}: rule ${rule} is in no rule index of ${t}`);
    out.push({ kind: k, family: fam, default: "accept", meaning: `the default rule \`${rule}\` decided: ${r.decides}`, source: r.source });
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// pages

interface Anchors {
  /** entry -> [page id, anchor] */
  entry: Map<Entry, string>;
  /** named $defs entry -> its type entry */
  type: Map<string, Entry>;
  /** loss family -> anchor on the on-loss page */
  family: Map<string, string>;
}

class PageWriter {
  private slugger = new GithubSlugger();
  private seen = new Set<string>();
  readonly lines: string[] = [];
  readonly errors: string[] = [];
  constructor(readonly id: string) {}
  heading(level: number, text: string): string {
    const base = new GithubSlugger().slug(plain(text));
    const slug = this.slugger.slug(plain(text));
    if (this.seen.has(base) || slug !== base) this.errors.push(`${pagePath(this.id)}: two headings make the anchor #${base}`);
    this.seen.add(base);
    this.block(`${"#".repeat(level)} ${text}`);
    return slug;
  }
  block(text: string) {
    if (this.lines.length > 0 && this.lines[this.lines.length - 1] !== "") this.lines.push("");
    this.lines.push(...text.split("\n"));
  }
  text() {
    while (this.lines[this.lines.length - 1] === "") this.lines.pop();
    return this.lines.join("\n") + "\n";
  }
}

/** A relative link from page `from` to an anchor of page `to`. */
const rel = (from: string, to: string, anchor: string) => (from === to ? `#${anchor}` : `${to}.md#${anchor}`);

/** Replaces `{{type:Name}}` with a link to the named entry (or its plain name). */
function types(md: string, from: string | undefined, a: Anchors | undefined): string {
  return md.replace(/\{\{type:([^}]+)\}\}/g, (_, n: string) => {
    const t = a?.type.get(n);
    if (from === undefined || a === undefined || t === undefined) return from === undefined ? n : "`" + n + "`";
    return `[\`${n}\`](${rel(from, t.page, a.entry.get(t)!)})`;
  });
}
export const plainType = (md: string) => types(md, undefined, undefined);

const fence = (json: Json, info = "json") => "```" + info + "\n" + compactJson(json) + "\n```";
const specLink = (ref: string, fromDir = "../") => {
  const r = specRef(ref);
  return `[${ref.replace(".md", "")} ${r.title.replace(/^[0-9.]+ /, "")}](${fromDir}${r.path}#${r.heading.slug})`;
};

/** The Markdown of one entry (below its heading). */
function entryBody(e: Entry, a: Anchors | undefined, model: Model): string {
  const out: string[] = [];
  const link = (x: Entry, label = x.path) => (a ? `[\`${label}\`](${rel(e.page, x.page, a.entry.get(x)!)})` : "`" + label + "`");
  /** A member's label: its name, or `[]` / `*` for the items or values. */
  const short = (c: Entry) => (c.path.startsWith(e.path) ? c.path.slice(e.path.length).replace(/^\./, "") : c.path);
  if (e.description) out.push(e.description);
  const facts: string[] = [];
  facts.push(`- **Type:** ${types(e.type, e.page, a)}`);
  if (e.constraints.length) facts.push(`- **Rules:** ${e.constraints.join("; ")}`);
  if (e.kind === "property") facts.push(`- **Required:** ${e.required ? "yes" : "no"}`);
  if (e.default !== undefined) facts.push(`- **Default:** \`${oneLine(e.default)}\``);
  if (e.inner) facts.push(`- **${e.inner.what}:** ${types(e.inner.type, e.page, a)}${e.inner.description ? ` — ${e.inner.description}` : ""}`);
  if (e.alternatives.length) {
    facts.push(`- **One of:**`);
    for (const alt of e.alternatives) {
      const bits = [types(alt.type, e.page, a), ...alt.constraints].join("; ");
      facts.push(`  - ${bits}${alt.description ? ` — ${alt.description}` : ""}`);
    }
  }
  if (e.children.length) {
    const one = e.children.length === 1 ? e.children[0].kind : undefined;
    const label = one === "item" ? "Each item" : one === "value" ? "Each value" : "Members";
    facts.push(`- **${label}:** ${e.children.map((c) => link(c, short(c))).join(", ")}`);
  }
  if (e.kind === "type") {
    const uses = usesOf(model, e.path);
    if (uses.length) facts.push(`- **Used by:** ${uses.map((u) => link(u)).join(", ")}`);
  }
  for (const [label, id] of [["Known values", e.knownValues], ["Known names", e.keyKnownValues]] as const) {
    const l = id === undefined ? undefined : lists().get(id);
    if (!l) continue;
    const closed = Array.isArray(e.node.enum) || "const" in e.node;
    facts.push(`- **${label}:** [${l.title}](${rel(e.page, "known-values", listAnchor(l))}) (\`${l.id}\`, ${l.values.length} values with labels; ${closed ? "the schema lists the valid values" : "other valid values are allowed"})`);
  }
  if (e.since !== "0.4") facts.push(`- **Since:** ${e.since}`);
  if (e.deprecated) facts.push(`- **Deprecated:** still accepted; do not write it.`);
  if (e.spec.length) facts.push(`- **Specification:** ${e.spec.map((s) => specLink(s)).join(", ")}`);
  out.push(facts.join("\n"));
  if (e.doc) out.push(e.doc.trim());
  const valid = e.examples.filter((x) => x.valid);
  const invalid = e.examples.filter((x) => !x.valid);
  if (valid.length) {
    out.push(valid.length === 1 ? "**Example**" : "**Examples**");
    // one label for a run of examples of the same alternative
    valid.forEach((x, i) => out.push((x.note && x.note !== valid[i - 1]?.note ? `*${x.note}:*\n\n` : "") + fence(x.json)));
  }
  if (invalid.length) {
    out.push(invalid.length === 1 ? "**Invalid example**" : "**Invalid examples**");
    for (const x of invalid) out.push(`Rejected: ${x.note}.\n\n${fence(x.json)}`);
  }
  if (e.keyExamples.length) {
    out.push("**Names of the map**");
    for (const x of e.keyExamples) out.push((x.valid ? "" : `Rejected as a name: ${x.note}.\n\n`) + fence(x.json));
  }
  return out.join("\n\n");
}

/** The tree of entries as a nested list of links. */
function tree(es: Entry[], from: string, a: Anchors | undefined, depth = 0): string[] {
  const out: string[] = [];
  for (const e of es) {
    const label = e.kind === "type" ? `\`${e.path}\` type` : "`" + e.path + "`";
    out.push(`${"  ".repeat(depth)}- ${a ? `[${label}](${rel(from, e.page, a.entry.get(e)!)})` : label}`);
    out.push(...tree(e.children, from, a, depth + 1));
  }
  return out;
}

const note = (p: PageDef) =>
  `> Reference of the \`.kbl.json\` format, version ${latest}, generated from the schema source (\`src/schema.ts\`) by \`tools/gen-docs.ts\`; every example on this page is checked against the schema. The specification${p.spec.length ? ` (${p.spec.map((s) => specLink(s)).join(", ")})` : ", [SPEC.md](../SPEC.md),"} is the normative text: where the two differ, the specification wins.`;

/** The text of one reference page, and the anchors of its entries. */
export function renderPage(p: PageDef, model: Model, a: Anchors | undefined, losses: LossKind[]): { text: string; errors: string[]; anchors: Map<Entry, string>; families: Map<string, string> } {
  const w = new PageWriter(p.id);
  const anchors = new Map<Entry, string>();
  const families = new Map<string, string>();
  const mine = model.entries.filter((e) => e.page === p.id);
  const roots = mine.filter((e) => !e.parent || e.parent.page !== p.id);
  w.heading(1, p.id === "index" ? "The `.kbl.json` reference" : p.id === "types" || p.id === "examples" ? p.title : `${p.title} reference`);
  w.block(note(p));
  w.block(p.intro);
  if (p.note) w.block(p.note);

  if (p.id === "index") {
    const root = model.nodes.get("")!.json;
    if (typeof root.description === "string") w.block(root.description);
    if (typeof root.doc === "string") w.block(root.doc.trim());
    w.heading(2, "Pages");
    w.block(pages.filter((q) => q.id !== "index").map((q) => `- [${q.title}](${q.id}.md) — ${q.intro}`).join("\n"));
    w.heading(2, "The whole file");
    w.block("Every member of a file, in the order of the specification. `[]` is an item of an array, `.*` the value of any key of a map; a type documented once under its own name is linked where it is used.");
    const top = model.entries.filter((e) => !e.parent && e.kind !== "type");
    const named = model.entries.filter((e) => e.kind === "type");
    w.block(tree(top, "index", a).join("\n"));
    w.heading(2, "Types");
    w.block(tree(named, "index", a).join("\n"));
  }

  if (p.example) {
    const files = exampleFiles(p.id);
    w.heading(2, files.length > 1 ? "Examples" : "Example");
    if (files.length === 0) w.block(`*No example yet: \`${exampleFile(p.id)}\`.*`);
    for (const file of files) {
      const text = visibleJson(readFileSync(file, "utf8"));
      const desc = ((JSON.parse(text) as Obj).metadata as Obj | undefined)?.description;
      const lines = memberLines(text);
      const ranges = p.members.map((m) => lines.get(m)).filter((r) => r !== undefined);
      const hl = ranges.map(([s, e]) => (s === e ? `${s}` : `${s}-${e}`)).join(",");
      w.block(`[\`${file}\`](../${file}) is a complete, valid file${ranges.length ? `; the lines of ${p.members.map((m) => "`" + m + "`").join(" and ")} are marked` : ""}.${typeof desc === "string" ? ` ${desc}` : ""}`);
      w.block("```json" + (hl ? ` {${hl}}` : "") + "\n" + text.trimEnd() + "\n```");
    }
  }

  if (p.id === "examples") {
    for (const f of readdirSync("examples").filter((f) => f.endsWith(".kbl.json")).sort()) {
      const text = visibleJson(readFileSync(`examples/${f}`, "utf8"));
      const doc = JSON.parse(text) as Obj;
      const md = (doc.metadata ?? {}) as Obj;
      w.heading(2, "`" + f + "`");
      w.block(`**${String(md.name ?? f)}.** ${String(md.description ?? "")}`.trim());
      w.block("```json\n" + text.trimEnd() + "\n```");
    }
    w.heading(2, "Examples on the reference pages");
    w.block(pages.flatMap((q) => exampleFiles(q.id).map((f) => `- [\`${f}\`](../${f}): [${q.title}](${q.id}.md#${exampleFiles(q.id).length > 1 ? "examples" : "example"})`)).join("\n"));
  }

  const fields = roots.filter((e) => e.kind !== "type");
  const typeRoots = roots.filter((e) => e.kind === "type");
  const emit = (e: Entry) => {
    anchors.set(e, w.heading(3, e.heading));
    w.block(entryBody(e, a, model));
    for (const c of e.children) if (c.page === p.id) emit(c);
  };
  if (fields.length && p.id !== "index") {
    w.heading(2, "Contents");
    w.block(tree(fields, p.id, a).join("\n"));
  }
  if (fields.length) {
    w.heading(2, "Fields");
    fields.forEach(emit);
  }
  if (typeRoots.length) {
    w.heading(2, p.id === "types" ? "Types" : "Types on this page");
    typeRoots.forEach(emit);
  }

  if (p.id === "on-loss") {
    w.heading(2, "Loss kinds");
    w.block(
      `Every kind a build or a conversion reports, with its default policy: SPEC §17.3 (${specLink("SPEC.md §17.3")}) is the normative table; the \`<target>Default.<rule>\` kinds come from the rule index of each target's document. \`onLoss.kinds\` also takes \`<family>.*\` for a whole family. A **fatal** kind is always \`error\`, whatever the file says.`,
    );
    const fams = [...new Set(losses.map((l) => l.family))];
    for (const f of fams) {
      families.set(f, w.heading(3, `Family \`${f}\``));
      const rows = losses.filter((l) => l.family === f);
      const src = [...new Set(rows.map((r) => r.source))].map((s) => `[${s}](../${s})`).join(", ");
      w.block(`${rows.length} kind${rows.length === 1 ? "" : "s"}, from ${src}.`);
      w.block(["| kind | default | when |", "|---|---|---|", ...rows.map((r) => `| \`${r.kind}\` | ${r.default === "fatal" ? "**fatal**" : r.default} | ${r.meaning} |`)].join("\n"));
    }
  }
  return { text: w.text(), errors: w.errors, anchors, families };
}

/** Every reference page, rendered twice: once to learn the anchors, once with links. */
export function renderPages(model: Model): { files: Map<string, string>; anchors: Anchors; errors: string[]; losses: LossKind[] } {
  const losses = lossKinds(model);
  const anchors: Anchors = { entry: new Map(), type: new Map(), family: new Map() };
  for (const p of pages) {
    const r = renderPage(p, model, undefined, losses);
    for (const [e, s] of r.anchors) anchors.entry.set(e, s);
    for (const [f, s] of r.families) anchors.family.set(f, s);
  }
  for (const e of model.entries) if (e.kind === "type") anchors.type.set(e.path, e);
  const files = new Map<string, string>();
  const errors: string[] = [];
  for (const p of pages) {
    const r = renderPage(p, model, anchors, losses);
    files.set(pagePath(p.id), r.text);
    errors.push(...r.errors);
    for (const [e, s] of r.anchors) if (anchors.entry.get(e) !== s) errors.push(`${pagePath(p.id)}: anchor of ${e.path} moved`);
  }
  files.set(knownValuesPath, renderKnownValues(model, anchors));
  for (const e of model.entries) {
    anchors.entry.get(e) ?? errors.push(`${e.path}: shown on no page`);
    e.anchor = anchors.entry.get(e) ?? "";
  }
  return { files, anchors, errors, losses };
}

/** The page of the lists of known values: one table per list, with the fields that name it. */
function renderKnownValues(model: Model, a: Anchors): string {
  const w = new PageWriter("known-values");
  w.heading(1, "Known values");
  w.block(
    "> Generated by `tools/gen-docs.ts` from `data/known-values/` (made by `tools/gen-known-values.ts` from the sources each list names). Every value is checked against the schema at each field that names its list. The same lists, keyed by schema pointer, are published as [`" +
      `${schemaId(model.version).replace(/kbl\.schema\.json$/, "kbl.known-values.json")}` +
      "`](" + schemaId(model.version).replace(/kbl\.schema\.json$/, "kbl.known-values.json") + ").",
  );
  w.block(
    "Labels for the values of some fields, for editors and messages (D285). A list never makes a value valid or invalid: the field's schema decides. A field whose schema lists its values (`enum`) is closed, and its list only adds labels; any other field is open, and a valid value that the list lacks is still valid. A field names its list with the documentation key `knownValues`, which the published schema leaves out.",
  );
  for (const l of lists().values()) {
    const anchor = w.heading(2, listHeading(l));
    if (anchor !== listAnchor(l)) w.errors.push(`${knownValuesPath}: anchor of ${l.id} is ${anchor}`);
    const users = model.entries.filter((e) => e.knownValues === l.id || e.keyKnownValues === l.id);
    w.block(`${l.values.length} values. Fields: ${users.map((e) => `[\`${e.path}\`](${e.page}.md#${a.entry.get(e)})${e.keyKnownValues === l.id ? " (names)" : ""}`).join(", ")}.`);
    w.block("Sources:\n\n" + l.sources.map((s) => `- ${s.url ? `[${s.name}](${s.url})` : s.name}${s.date ? `, ${s.date}` : ""}`).join("\n"));
    const tags = l.values.some((v) => v.tag !== undefined);
    const cell = (s: string) => s.replaceAll("|", "\\|");
    w.block(
      [tags ? "| value | label | tag |" : "| value | label |", tags ? "|---|---|---|" : "|---|---|", ...l.values.map((v) => `| \`${visibleJson(JSON.stringify(v.value))}\` | ${cell(v.label)} |${tags ? ` ${v.tag ? "`" + v.tag + "`" : ""} |` : ""}`)].join("\n"),
    );
  }
  // names to avoid, not labels: no list of known values, so not in kbl.known-values.json
  const dllNames = readFileSync(dllNamesPath, "utf8").split("\n").map((s) => s.trim()).filter((s) => s && !s.startsWith("#"));
  w.heading(2, "Layout DLL names Windows ships");
  w.block(
    `${dllNames.length} names, from \`${dllNamesPath}\`. Names a new [\`targets.windows.dllName\`](targets-windows.md#targetswindowsdllname) must not use: an installer never replaces a file it does not own, so it refuses to install a layout whose DLL has the name of one of these (yakbd's \`installer.dllNameTaken\`, [SPEC §17.1](../SPEC.md#171-loss-reports), D300). They are the base names, in lower case, of the files \`kbd*.dll\` in \`C:\\Windows\\System32\` of a Windows 11 x64 test machine; compare without case. A name not listed may still be taken on another edition or language of Windows, or by another program. Make the name your own (\`kbdusdev\`, not \`kbdus\`).`,
  );
  w.block(dllNames.map((n) => "`" + n + "`").join(" "));
  return w.text();
}

// ---------------------------------------------------------------------------------------------------------------
// LLM files

const header = (title: string, summary: string) => `# ${title}\n\n> ${summary}\n`;

/** A document as one part of an LLM file: its own H1, then `Source:`; a link to a document the file holds becomes
 * its text (the file holds the target too), every other link absolute; no line marks; a reference page without its
 * "Contents" list (the headings say the same). */
function part(path: string, text: string, included: Set<string>): string {
  let body = text;
  if (path.startsWith("reference/")) body = body.replace(/\n## Contents\n[\s\S]*?(?=\n## )/, "");
  const md = plainFences(inlineLinks(body, path, included)).trimEnd();
  const lines = md.split("\n");
  const h1 = lines.findIndex((l) => l.startsWith("# "));
  const src = `Source: ${urlOf(path)}`;
  if (h1 < 0) return `# ${path}\n\n${src}\n\n${md}\n`;
  lines.splice(h1 + 1, 0, "", src);
  return lines.join("\n") + "\n";
}

export function llmsFull(texts: Map<string, string>): string {
  const all = documents();
  const docs = all.filter((d) => d.full);
  const others = all.filter((d) => !d.full);
  const included = new Set(docs.map((d) => d.path));
  const out = [
    header(
      `The .kbl.json keyboard-layout format, version ${latest}: complete documentation`,
      "Everything about the .kbl.json format in one Markdown file, for language models and other tools: the specification (normative), the reference of every member generated from the schema with all its examples, the build rules of each target, and the compatibility rules. Each part starts with its title and the URL of its page; the loss-kind table of SPEC §17.3 is given once, in the onLoss reference part. Website: https://yakbd.github.io/spec/ · JSON Schema: " +
        schemaId(latest) +
        " · the same content as JSON: https://yakbd.github.io/spec/kbl-docs.json",
    ),
    "## Parts\n\n" + docs.map((d) => `- [${plain(titleOf(texts.get(d.path)!, d.path))}](${urlOf(d.path)})`).join("\n") + "\n",
    "## Not in this file\n\nWhat each import format covers (also in kbl-docs.json):\n\n" + others.map((d) => `- [${plain(titleOf(texts.get(d.path)!, d.path))}](${urlOf(d.path)})`).join("\n") + "\n",
    ...docs.map((d) => part(d.path, d.path === "SPEC.md" ? withoutLossTable(texts.get(d.path)!) : texts.get(d.path)!, included)),
  ];
  return out.join("\n");
}

/** SPEC.md with the table rows of §17.3 replaced by a pointer to the reference's per-family tables (the same rows);
 * the prose of the section stays. */
const withoutLossTable = (spec: string) =>
  spec.replace(/(\n### 17\.3 Loss kinds\n)([\s\S]*?)(\n## 18\. )/, (_, h: string, body: string, next: string) => {
    const kept = body.replace(/(?:^\|.*\n)+/m, `The table of loss kinds, by family and with the default-rule kinds of each target, is at ${urlOf("reference/on-loss.md")}#loss-kinds (the onLoss reference part).\n`);
    return h + kept + next;
  });

/** Links of `md` (a document at `from`): to a document in `included` their text, every other one absolute. */
function inlineLinks(md: string, from: string, included: Set<string>): string {
  const lines = md.split("\n");
  eachTextLine(md, (line, i) => {
    lines[i] = line.replace(/\[((?:[^\]\\]|\\.)*)\]\(<?([^)\s>]+)>?\)/g, (all, label: string, href: string) => {
      const r = resolve(from, href);
      if (!r) return all;
      if (included.has(r[0])) return label;
      return `[${label}](${urlOf(r[0]) + r[1]})`;
    });
  });
  return lines.join("\n");
}

const titleOf = (md: string, path: string) => headings(md).find((h) => h.level === 1)?.text ?? path;

/** The short form: the specification without its long tables, and one line per member with one example. */
/** A list of more than 20 backticked values (`one of \`a\`, \`b\`, …`) shortened to its size and where it is listed. */
const shortLists = (facts: string, where: string) =>
  facts.replace(/one of ((?:`[^`]*`, ){20,}`[^`]*`)/g, (_, list: string) => `one of ${list.split(", ").length} names, listed at ${where}`).replace(/ values \(listed below\)/g, ` values, listed at ${where}`);

/** The table that follows the line starting with `marker` in `md`: its rows up to the first line that is not one. */
function tableAfter(md: string, marker: string, doc: string): string {
  const lines = md.split("\n");
  const i = lines.findIndex((l) => l.startsWith(marker));
  const start = i < 0 ? -1 : lines.findIndex((l, j) => j > i && l.startsWith("|"));
  if (start < 0) throw new Error(`${doc}: no table after ${marker}`);
  let end = start;
  while (end < lines.length && lines[end].startsWith("|")) end++;
  return lines.slice(start, end).join("\n");
}

/** The two Windows encoding tables (targets/windows.md §6 cells, §8 dead-key entries): the build rules that most
 *  often decide whether an edit can be typed on Windows. */
function windowsLimits(texts: Map<string, string>): string {
  const w = texts.get("targets/windows.md")!;
  return [
    "# Windows limits",
    "",
    `Source: ${urlOf("targets/windows.md")} (§6 and §8 of the Windows build rules; every target's build rules are in llms-full.txt and at https://yakbd.github.io/spec/<target>.md)`,
    "",
    "What one binding becomes in a Windows layout DLL (§6; a unit is a UTF-16 code unit):",
    "",
    tableAfter(w, "**A binding becomes cells**", "targets/windows.md §6"),
    "",
    "What a dead-key entry becomes (§8). An entry that cannot be written is dropped, and Windows then types the dead key's character followed by the base, as for a base without an entry:",
    "",
    tableAfter(w, "**Entries**", "targets/windows.md §8"),
    "",
  ].join("\n");
}

export function llmsSmall(texts: Map<string, string>, model: Model): string {
  // §17.3's table (its rows) and Appendix A (position names) are long lists; the short form names them.
  let spec = withoutLossTable(texts.get("SPEC.md")!);
  spec = spec.replace(/\n## Appendix A\.[\s\S]*$/, "\n");
  const lines: string[] = [];
  for (const p of pages) {
    const es = model.entries.filter((e) => e.page === p.id);
    if (es.length === 0) continue;
    lines.push(`## Reference: ${p.title}`, "", `Source: ${urlOf(pagePath(p.id))}`, "");
    for (const e of es) {
      const facts = [plainType(e.type), ...(e.kind === "property" ? [e.required ? "required" : "optional"] : []), ...e.constraints];
      const ex = e.examples.find((x) => x.valid);
      const kv = [e.knownValues, e.keyKnownValues].flatMap((id) => (id && lists().get(id) ? [lists().get(id)!] : []));
      const known = kv.map((l) => `${ex ? "." : ""} Known values: ${l.title} (${l.values.length}), ${urlOf(knownValuesPath)}#${listAnchor(l)}.`).join("");
      lines.push(`- \`${e.kind === "type" ? e.path + "` type" : e.path + "`"} (${shortLists(facts.join("; "), urlOf(pagePath(p.id)))})${e.description ? `: ${e.description}` : ""}${ex ? ` Example: \`${oneLine(ex.json)}\`` : ""}${known}`);
    }
    lines.push("");
  }
  return [
    header(
      `The .kbl.json keyboard-layout format, version ${latest}: short documentation`,
      "Recipes for language models, the specification of the .kbl.json format without its two long tables, the Windows encoding limits, and every member of a file with its type, rules and one example. It leaves out the other build rules of the targets. The complete documentation, with every example and the build rules of every target: https://yakbd.github.io/spec/llms-full.txt · JSON Schema: " + schemaId(latest),
    ),
    part("RECIPES.md", texts.get("RECIPES.md")!, new Set(["RECIPES.md", "SPEC.md"])),
    part("SPEC.md", spec, new Set(["RECIPES.md", "SPEC.md"])),
    windowsLimits(texts),
    plainFences(lines.join("\n")).trimEnd() + "\n",
  ].join("\n");
}

// ---------------------------------------------------------------------------------------------------------------
// bundle

/** The H2 sections of a document (the text before the first H2 is a section of its own, under the H1). */
function sectionsOf(path: string, text: string, kind: KblDocs["sections"][number]["kind"], fields: KblDocs["fields"]) {
  const md = plainFences(absoluteLinks(text, path));
  const hs = headings(md);
  const lines = md.split("\n");
  const cut = [0, ...hs.filter((h) => h.level === 2).map((h) => h.line), lines.length];
  const docRef = /^(SPEC\.md|targets\/[a-z0-9-]+\.md|coverage\/[a-z0-9-]+\.md)$/.test(path) ? path : undefined;
  const out: KblDocs["sections"] = [];
  const route = urlOf(path).slice("https://yakbd.github.io/".length);
  for (let i = 0; i + 1 < cut.length; i++) {
    const [s, e] = [cut[i], cut[i + 1]];
    if (s === e) continue;
    const own = hs.filter((h) => h.line >= s && h.line < e);
    const top = own.find((h) => h.level <= 2) ?? own[0];
    const body = lines.slice(s, e).join("\n").trim();
    if (body === "") continue;
    const refs = docRef
      ? own.map((h) => /^([0-9]+(?:\.[0-9]+)*)(?:\.|) /.exec(plain(h.text))?.[1]).filter((n) => n !== undefined).map((n) => `${docRef} §${n}`)
      : [];
    const anchor = top && top.level === 2 ? top.slug : "";
    out.push({
      id: anchor ? `${route}#${anchor}` : route,
      kind,
      document: path,
      title: plain(top?.text ?? path),
      url: urlOf(path) + (anchor ? `#${anchor}` : ""),
      mdUrl: mdUrlOf(path),
      headings: own.filter((h) => h !== top).map((h) => ({ level: h.level, title: plain(h.text), url: `${urlOf(path)}#${h.slug}` })),
      specRefs: refs,
      schemaPointers: fields.filter((f) => f.spec.some((r) => refs.includes(r.ref)) || (kind === "reference" && f.url.startsWith(urlOf(path) + "#") && anchor === "")).map((f) => f.pointer),
      markdown: body,
    });
  }
  return out;
}

export function bundle(model: Model, texts: Map<string, string>, anchors: Anchors, losses: LossKind[]): KblDocs {
  const fieldUrl = (e: Entry) => `${urlOf(pagePath(e.page))}#${anchors.entry.get(e)}`;
  const fields: KblDocs["fields"] = model.entries.map((e) => {
    const n: Obj = { ...(e.inlined?.json ?? {}), ...e.node };
    return {
      pointer: "#" + e.pointer,
      path: e.path,
      ...(e.kind === "type" ? { usedBy: usesOf(model, e.path).map((u) => u.path) } : { paths: e.paths }),
      kind: e.kind,
      page: e.page,
      url: fieldUrl(e),
      type: plainType(e.type),
      ...(e.kind === "property" ? { required: e.required === true } : {}),
      ...(e.default !== undefined ? { default: e.default } : {}),
      ...(Array.isArray(n.enum) ? { enum: n.enum } : {}),
      ...("const" in n ? { const: n.const } : {}),
      rules: e.constraints.map(plainType),
      ...(e.alternatives.length ? { oneOf: e.alternatives.map((x) => ({ type: plainType(x.type), rules: x.constraints, ...(x.description ? { description: x.description } : {}) })) } : {}),
      description: e.description,
      ...(e.doc ? { doc: plainFences(absoluteLinks(e.doc.trim(), pagePath(e.page))) } : {}),
      since: e.since,
      ...(e.deprecated ? { deprecated: true } : {}),
      spec: e.spec.map((s) => ({ ref: s, title: specRef(s).title, url: specRef(s).url })),
      examples: e.examples.map((x: Example) => ({ json: x.json, valid: x.valid, ...(x.note ? { note: x.note } : {}) })),
      ...(e.keyExamples.length ? { keyExamples: e.keyExamples.map((x: Example) => ({ json: x.json, valid: x.valid, ...(x.note ? { note: x.note } : {}) })) } : {}),
      ...(e.knownValues ? { knownValues: e.knownValues } : {}),
      ...(e.keyKnownValues ? { keyKnownValues: e.keyKnownValues } : {}),
      ...(e.children.length ? { members: e.children.map((c) => c.path) } : {}),
    };
  });
  const sections = documents().flatMap((d) => (d.kind === "recipes" ? [] : sectionsOf(d.path, texts.get(d.path)!, d.kind, fields)));
  const examples: KblDocs["examples"] = [];
  const files = [
    ...readdirSync("examples").filter((f) => f.endsWith(".kbl.json")).sort().map((f) => `examples/${f}`),
    ...pages.flatMap((p) => exampleFiles(p.id)),
  ];
  for (const file of files) {
    const json = JSON.parse(readFileSync(file, "utf8")) as Obj;
    const md = (json.metadata ?? {}) as Obj;
    const pid = pages.find((p) => exampleFiles(p.id).includes(file))?.id;
    examples.push({
      id: file.slice(0, -".kbl.json".length),
      title: String(md.name ?? file),
      ...(typeof md.description === "string" ? { description: md.description } : {}),
      file,
      url: pid ? `${urlOf(pagePath(pid))}#${exampleFiles(pid).length > 1 ? "examples" : "example"}` : `${urlOf(pagePath("examples"))}#${new GithubSlugger().slug(file.slice("examples/".length))}`,
      json,
      covers: covers(model, json),
    });
  }
  return {
    $schema: bundleSchemaId,
    format: "kbl-docs/1",
    specVersion: model.version,
    schemaId: schemaId(model.version),
    schema: published(model.version),
    sections,
    fields,
    examples,
    lossKinds: losses.map((l) => ({
      kind: l.kind,
      family: l.family,
      default: l.default,
      meaning: plainFences(absoluteLinks(l.meaning, l.source)),
      url: `${urlOf("reference/on-loss.md")}#${anchors.family.get(l.family)}`,
      source: urlOf(l.source),
    })),
    knownValues: Object.fromEntries(
      [...lists().values()].map((l) => [l.id, { title: l.title, url: `${urlOf(knownValuesPath)}#${listAnchor(l)}`, sources: l.sources, values: l.values }]),
    ),
  };
}

/** The canonical paths of the members a file uses. */
function covers(model: Model, doc: Json): string[] {
  const hit = new Set<Entry>();
  const visit = (v: Json, path: string) => {
    if (path !== "") {
      const e = entryAtPath(model, path);
      if (e) hit.add(e);
    }
    if (Array.isArray(v)) v.forEach((x) => visit(x, `${path}[]`));
    else if (v !== null && typeof v === "object") {
      for (const [k, x] of Object.entries(v)) {
        const p = path === "" ? k : `${path}.${k}`;
        visit(x, model.fullPaths.has(p) ? p : `${path}.*`);
      }
    }
  };
  visit(doc, "");
  return model.entries.filter((e) => hit.has(e)).map((e) => e.path);
}

export { page };
