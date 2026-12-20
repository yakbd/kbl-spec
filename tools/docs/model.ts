// The documentation model: every position of a .kbl.json file that the schema describes, with its documentation keys
// (src/AGENTS.md), placed on one reference page under one canonical path. tools/gen-docs.ts renders the pages, the
// LLM files and the bundle from this one model, so they always say the same.
//
// Paths: `.name` is a property, `[]` an array item, `.*` the value of any key of a map: `hardware.layers[].bindings.*`.
// A `$defs` entry used at one place is documented there. One used at several places is documented once, under its
// own name ("`MarkedText` type", paths `MarkedText[].marker`), on the page of all its uses, or on the types page when
// its uses are on several pages.
import { annotated, type Json, type Node, type Obj } from "../schema-json.ts";
import { versions, type Version } from "../../src/schema.ts";
import { visibleJson } from "./json-text.ts";

export interface PageDef {
  id: string;
  title: string;
  /** The top-level paths this page documents ("metadata", "targets.windows"); the longest match wins. */
  members: string[];
  /** The SPEC sections that define its members; each must link to this page. */
  spec: string[];
  intro: string;
  /** Optional text after the intro, on the page only (not in the index's list of pages). */
  note?: string;
  /** Whether the page shows a whole-file example (`examples/reference/<id>.kbl.json`). */
  example: boolean;
}

const target = (name: string, title: string, spec: string, rules: string): PageDef => ({
  id: `targets-${name}`,
  title: "`targets." + name + "`",
  members: [`targets.${name}`],
  spec: [spec],
  intro: `The ${title} build options of a layout. ${rules}`,
  example: true,
});

/** The reference pages in reading order (SPEC order). */
export const pages: PageDef[] = [
  {
    id: "index",
    title: "Reference",
    members: ["$schema", "kbl", "targets"],
    spec: ["SPEC.md §3"],
    intro: "Every member of a `.kbl.json` file, generated from the schema source with its documentation and examples.",
    example: false,
  },
  { id: "metadata", title: "`metadata`", members: ["metadata"], spec: ["SPEC.md §4"], intro: "Who made the layout, what it is called, where it came from.", example: true },
  { id: "settings", title: "`settings`", members: ["settings"], spec: ["SPEC.md §5"], intro: "Switches that change how the whole layout behaves.", example: true },
  { id: "positions-forms", title: "`positions` and `forms`", members: ["positions", "forms"], spec: ["SPEC.md §6.1", "SPEC.md §6.2"], intro: "The physical keys (positions) and the hardware arrangements they form.", note: "A form is optional, and a layout needs none to serve a keyboard: one that binds `IntlBackslash` (the extra key left of Z) already works on ISO keyboards, whatever its form. A form changes no Windows, macOS, Linux (XKB), Android, ChromeOS or iOS build. It is read by the YAKBD Editor (which keyboard it draws; without one it draws ISO when `IntlBackslash` is bound, else US), by the CLDR Keyboard 3.0 XML export and the Keyman LDML build (the form they name; without `formId` the file's only form, else the one the ISO, JIS and ABNT2 keys bound need: `iso` when `IntlBackslash` is bound). A file that names one of the implied forms in `hardware.formId` still carries its rows in full in `forms` (SPEC §6.2).", example: true },
  { id: "modifiers", title: "`customModifiers`", members: ["customModifiers"], spec: ["SPEC.md §7.2"], intro: "Modifier and lock components beyond the built-in ones.", example: true },
  { id: "keys", title: "`keys`", members: ["keys"], spec: ["SPEC.md §8"], intro: "The bag of keys: what a key types and its touch gestures, referred to by layers.", example: true },
  { id: "hardware", title: "`hardware`", members: ["hardware"], spec: ["SPEC.md §9.1"], intro: "The layers of the physical keyboard and what each position does in them.", example: true },
  { id: "touch", title: "`touch`", members: ["touch"], spec: ["SPEC.md §9.4"], intro: "Touch layouts: layer sets for on-screen keyboards, with rows, sizes and layer switches.", example: true },
  { id: "dead-keys", title: "`deadKeys`", members: ["deadKeys"], spec: ["SPEC.md §10"], intro: "Dead keys and their tables.", example: true },
  { id: "gestures", title: "`flicks`", members: ["flicks"], spec: ["SPEC.md §11.1"], intro: "Flick gestures of touch keys (long press and multi-tap are members of `keys`).", example: true },
  { id: "displays", title: "`displays`", members: ["displays"], spec: ["SPEC.md §12"], intro: "What key caps show where the output is not a good label.", example: true },
  { id: "variables-transforms", title: "`variables` and `transforms`", members: ["variables", "transforms"], spec: ["SPEC.md §13.1", "SPEC.md §13.2"], intro: "Variables, and the transforms and reorders applied to the text after each input.", example: true },
  { id: "tests", title: "`tests`", members: ["tests"], spec: ["SPEC.md §15"], intro: "Test files: keystrokes and the text they must produce.", example: true },
  target("windows", "Windows (layout DLL and installer)", "SPEC.md §16.1", "The target's build rules: [targets/windows.md](../targets/windows.md) and [targets/windows-install.md](../targets/windows-install.md)."),
  target("klc", "`.klc` (MSKLC source)", "SPEC.md §16.2", "Every other `.klc` value comes from [`targets.windows`](targets-windows.md) and the Windows default rules."),
  target("cldr", "CLDR Keyboard 3.0 XML", "SPEC.md §16.3", "What the XML holds and how it maps: [coverage/cldr-keyboard3.md](../coverage/cldr-keyboard3.md)."),
  target("macos", "macOS (`.keylayout` bundle)", "SPEC.md §16.4", "The target's build rules: [targets/macos.md](../targets/macos.md)."),
  target("xkb", "Linux (XKB and Compose)", "SPEC.md §16.5", "The target's build rules: [targets/xkb.md](../targets/xkb.md)."),
  target("android", "Android physical keyboard", "SPEC.md §16.6", "The target's build rules: [targets/android.md](../targets/android.md)."),
  target("androidime", "Android on-screen keyboard", "SPEC.md §16.7", "The target's build rules: [targets/androidime.md](../targets/androidime.md)."),
  target("ios", "iOS on-screen keyboard", "SPEC.md §16.8", "The target's build rules: [targets/ios.md](../targets/ios.md)."),
  target("chromeos", "ChromeOS input method", "SPEC.md §16.9", "The target's build rules: [targets/chromeos.md](../targets/chromeos.md)."),
  target("keyman", "Keyman package", "SPEC.md §16.10", "The target's build rules: [targets/keyman.md](../targets/keyman.md)."),
  { id: "targets-qmk", title: "`hostLayout`, `targets.qmk`, `targets.via` and `targets.vial`", members: ["hostLayout", "targets.qmk", "targets.via", "targets.vial"], spec: ["SPEC.md §16.12", "SPEC.md §16.13", "SPEC.md §16.17", "SPEC.md §16.18"], intro: "The host table, the QMK keymap.json output with its board, and the VIA and Vial outputs, which read that board. The rules: [targets/qmk.md](../targets/qmk.md).", example: true },
  target("kanata", "Kanata configuration", "SPEC.md §16.14", "The target's build rules: [targets/kanata.md](../targets/kanata.md)."),
  target("keyd", "keyd configuration", "SPEC.md §16.20", "The target's build rules: [targets/keyd.md](../targets/keyd.md); what a keyd file holds and its import: [coverage/keyd.md](../coverage/keyd.md). New in 0.13."),
  target("dof", "`.dof` layout file", "SPEC.md §16.15", "The format's rules: [targets/dof.md](../targets/dof.md); what each member becomes: [coverage/dof.md](../coverage/dof.md)."),
  target("akl", "akl.gg layout `.jsonc`", "SPEC.md §16.16", "The format's rules: [targets/akl.md](../targets/akl.md); what each member becomes: [coverage/akl.md](../coverage/akl.md)."),
  target("kbdgen", "kbdgen bundle", "SPEC.md §16.19", "What each part of a bundle becomes: [coverage/kbdgen.md](../coverage/kbdgen.md)."),
  { id: "on-loss", title: "`onLoss` and loss kinds", members: ["onLoss"], spec: ["SPEC.md §17.2"], intro: "What a build or conversion does when the output cannot express part of the file: the policy, and every loss kind with its default.", example: true },
  { id: "extensions", title: "`extensions` and `cldrSpecial`", members: ["extensions", "cldrSpecial"], spec: ["SPEC.md §18"], intro: "Members the specification does not define, and CLDR `special` elements kept verbatim.", example: true },
  { id: "types", title: "Shared types", members: [], spec: ["SPEC.md §2"], intro: "The value types used on several pages: text, identifiers, modifier sets, and the like.", example: false },
  { id: "examples", title: "Example files", members: [], spec: [], intro: "The complete sample layouts of the specification, each one valid.", example: false },
];
const pageById = new Map(pages.map((p) => [p.id, p]));
export const page = (id: string) => pageById.get(id)!;

/** Where a `$defs` entry used on several pages is documented instead of the types page. */
const homeOverride: Record<string, string> = { OnLoss: "on-loss" };

export interface Example {
  json: Json;
  valid: boolean;
  /** For an invalid example: the rule it breaks. For an example of one alternative: which one. */
  note?: string;
}

export interface Alternative {
  /** Markdown type with links (rendered later). */
  type: string;
  constraints: string[];
  description?: string;
}

export interface Entry {
  kind: "property" | "item" | "value" | "type";
  /** The schema node documented (`/$defs/Key/properties/output`), "" for none. */
  pointer: string;
  path: string;
  /** Every path of a file at which this node applies (the canonical one first). */
  paths: string[];
  page: string;
  heading: string;
  anchor: string;
  /** The node itself, then the `$defs` entry it inlines (single use), whose keys it inherits. */
  node: Obj;
  inlined?: { name: string; json: Obj };
  /** A use of a `$defs` entry documented under its own name. */
  named?: string;
  required?: boolean;
  description: string;
  doc?: string;
  /** Whether `doc` is the node's own (not inherited from a `$defs` entry). */
  ownDoc: boolean;
  examples: Example[];
  /** Examples of the names of a map (its `propertyNames`). */
  keyExamples: Example[];
  /** The id of the list of known values of the value (tools/known-values.ts), and of the names of a map. */
  knownValues?: string;
  keyKnownValues?: string;
  /** Whether the examples come from the node (or, for a `$ref` property, its entry), not only from alternatives. */
  ownExamples: boolean;
  spec: string[];
  since: Version;
  deprecated: boolean;
  default?: Json;
  /** Markdown type (with `{{type:Name}}` links), plain type, constraints (Markdown). */
  type: string;
  constraints: string[];
  alternatives: Alternative[];
  /** Item or value description of an array or map (when the item has no entry of its own). */
  inner?: { what: "Items" | "Values"; type: string; description?: string };
  children: Entry[];
  parent?: Entry;
}

export interface Model {
  version: Version;
  schema: Obj;
  nodes: Map<string, Node>;
  entries: Entry[];
  /** Named `$defs` entries and their home page. */
  named: Map<string, string>;
  /** Every pointer whose documentation keys some entry shows. */
  rendered: Set<string>;
  /** Every full path of a file → the pointer of the node that applies there (all `$defs` expanded). */
  fullPaths: Map<string, string[]>;
  byPointer: Map<string, Entry>;
}

const isObj = (v: Json | undefined): v is Obj => v !== null && typeof v === "object" && !Array.isArray(v);
const arr = (v: Json | undefined): Json[] => (Array.isArray(v) ? v : []);
const esc = (s: string) => s.replaceAll("~", "~0").replaceAll("/", "~1");
const defName = (ref: Json | undefined) => (typeof ref === "string" && ref.startsWith("#/$defs/") ? ref.slice(8) : undefined);
const code = (v: Json) => "`" + visibleJson(JSON.stringify(v)) + "`";
const name = (n: string) => "`" + n + "`";
/** A node that only states `required` names (a branch of an anyOf/oneOf/not written by src/schema.ts). */
const requiredOnly = (n: Json) => isObj(n) && Object.keys(n).every((k) => k === "required" || k === "description");
const docKeysOf = ["doc", "examples", "invalidExamples", "spec", "knownValues"] as const;
export const hasDocKeys = (n: Obj) => docKeysOf.some((k) => k in n);

/** " (each item)", " (each value of each item)": what the trailing `[]` and `.*` of a path are, so that the anchors of
 * `a`, `a[]` and `a[][]` differ (an anchor drops the brackets). */
export function eachSuffix(path: string): string {
  const words: string[] = [];
  for (let p = path; ; ) {
    if (p.endsWith("[]")) (words.push("each item"), (p = p.slice(0, -2)));
    else if (p.endsWith(".*")) (words.push("each value"), (p = p.slice(0, -2)));
    else break;
  }
  return words.length ? ` (${words.join(" of ")})` : "";
}

/** The part of a path a page claims: the longest member it starts with. */
export function pageForPath(path: string): string {
  let best: [string, number] = ["index", -1];
  for (const p of pages) {
    for (const m of p.members) {
      if ((path === m || path.startsWith(m + ".") || path.startsWith(m + "[")) && m.length > best[1]) best = [p.id, m.length];
    }
  }
  return best[0];
}

export function buildModel(version: Version = versions[versions.length - 1]): Model {
  const { schema, nodes: list } = annotated(version);
  const nodes = new Map(list.map((n) => [n.pointer, n]));
  const json = (p: string): Obj => nodes.get(p)?.json ?? {};
  const defs = isObj(schema.$defs) ? schema.$defs : {};

  // $ref counts: a $defs entry referred to once is inlined where it is used; more often, it is named.
  const refCount = new Map<string, number>();
  const refNodes = new Map<string, string[]>();
  for (const n of list) {
    const d = defName(n.json.$ref);
    if (d) {
      refCount.set(d, (refCount.get(d) ?? 0) + 1);
      refNodes.set(d, [...(refNodes.get(d) ?? []), n.pointer]);
    }
  }
  const isNamed = (d: string) => (refCount.get(d) ?? 0) > 1;

  // ---- full expansion: every path of a file and the nodes that apply there ----
  const fullPaths = new Map<string, string[]>();
  const ptrPaths = new Map<string, string[]>();
  const addPath = (path: string, ptr: string) => {
    fullPaths.set(path, [...(fullPaths.get(path) ?? []), ptr]);
    ptrPaths.set(ptr, [...(ptrPaths.get(ptr) ?? []), path]);
  };
  const expand = (ptr: string, path: string, depth: number) => {
    if (depth > 40) throw new Error(`${ptr}: too deep`);
    for (const c of childPositions(ptr)) {
      addPath(c.path(path), c.ptr);
      expand(c.ptr, c.path(path), depth + 1);
    }
  };

  /** The positions inside a node: properties, items, map values, also through $ref and anyOf/oneOf branches. */
  function childPositions(ptr: string): { ptr: string; kind: Entry["kind"]; name?: string; required?: boolean; path: (p: string) => string }[] {
    const n = json(ptr);
    const d = defName(n.$ref);
    const out: ReturnType<typeof childPositions> = [];
    if (d) out.push(...childPositions(`/$defs/${esc(d)}`));
    const req = new Set(arr(n.required).map(String));
    if (isObj(n.properties)) {
      for (const k of Object.keys(n.properties)) {
        out.push({ ptr: `${ptr}/properties/${esc(k)}`, kind: "property", name: k, required: req.has(k), path: (p) => (p === "" ? k : `${p}.${k}`) });
      }
    }
    if (isObj(n.items)) out.push({ ptr: `${ptr}/items`, kind: "item", path: (p) => `${p}[]` });
    if (isObj(n.additionalProperties)) out.push({ ptr: `${ptr}/additionalProperties`, kind: "value", path: (p) => `${p}.*` });
    for (const k of ["oneOf", "anyOf"] as const) {
      arr(n[k]).forEach((alt, i) => {
        if (!requiredOnly(alt)) out.push(...childPositions(`${ptr}/${k}/${i}`));
      });
    }
    return out;
  }
  expand("", "", 0);

  // ---- canonical placement: root walk (pages by path), then each named entry on its home page ----
  const named = new Map<string, string>();
  const placed = new Map<string, string>(); // pointer of a $ref node -> page it is shown on
  const entries: Entry[] = [];
  const byPointer = new Map<string, Entry>();
  const rendered = new Set<string>();
  const usedOn = (d: string) => (refNodes.get(d) ?? []).map((p) => placed.get(p));

  /** Markdown type of a node; `{{type:Name}}` stands for a link to a named entry. */
  function typeOf(n: Obj): string {
    const d = defName(n.$ref);
    if (d) return isNamed(d) ? `{{type:${d}}}` : typeOf(json(`/$defs/${esc(d)}`));
    if ("const" in n) return code(n.const!);
    if (Array.isArray(n.enum)) return `${n.type ?? "value"}, one of ${n.enum.map((e) => code(e)).join(", ")}`;
    const alts = [...arr(n.oneOf), ...arr(n.anyOf)].filter((a) => !requiredOnly(a));
    if (alts.length > 0 && n.type === undefined) return alts.map((a) => typeOf(a as Obj)).join(" or ");
    const wrap = (t: string) => (t.includes(" or ") ? `(${t})` : t);
    switch (n.type) {
      case "array":
        return isObj(n.items) ? `array of ${wrap(typeOf(n.items))}` : "array";
      case "object":
        if (isObj(n.additionalProperties) && !isObj(n.properties)) {
          const keys = isObj(n.propertyNames) ? typeOf(n.propertyNames) : "string";
          const vals = Object.keys(n.additionalProperties).length === 0 ? "any JSON value" : typeOf(n.additionalProperties);
          return `map from ${keys} to ${wrap(vals)}`;
        }
        if (isObj(n.properties)) {
          const ks = Object.keys(n.properties);
          if (ks.length <= 3) return `object with ${ks.map(name).join(", ")}`;
        }
        return "object";
      case undefined:
        return Object.keys(n).filter((k) => !["description", ...docKeysOf, "since", "deprecated", "title"].includes(k)).length === 0 ? "any JSON value" : "value";
      default:
        return String(n.type);
    }
  }

  function constraintsOf(n: Obj): string[] {
    const c: string[] = [];
    if (typeof n.pattern === "string") c.push(`matches ${"`" + visibleJson(n.pattern) + "`"}`);
    if (typeof n.minLength === "number") c.push(`at least ${n.minLength} character${n.minLength === 1 ? "" : "s"}`);
    if (typeof n.maxLength === "number") c.push(`at most ${n.maxLength} characters`);
    if (typeof n.minimum === "number" && typeof n.maximum === "number") c.push(`from ${n.minimum} to ${n.maximum}`);
    else if (typeof n.minimum === "number") c.push(`at least ${n.minimum}`);
    else if (typeof n.maximum === "number") c.push(`at most ${n.maximum}`);
    if (typeof n.exclusiveMinimum === "number") c.push(`more than ${n.exclusiveMinimum}`);
    if (typeof n.minItems === "number") c.push(`at least ${n.minItems} item${n.minItems === 1 ? "" : "s"}`);
    if (typeof n.maxItems === "number") c.push(`at most ${n.maxItems} items`);
    if (n.uniqueItems === true) c.push("no item twice");
    if (isObj(n.propertyNames)) {
      const pn = n.propertyNames;
      if (typeof pn.pattern === "string") c.push(`names match ${"`" + visibleJson(pn.pattern) + "`"}`);
      if (isObj(pn.not) && "const" in pn.not) c.push(`no name ${code(pn.not.const!)}`);
      if (isObj(pn.not) && Array.isArray(pn.not.enum)) c.push(`no name is one of ${pn.not.enum.map((e) => code(e)).join(", ")}`);
      if (Array.isArray(pn.enum)) c.push(`names: ${pn.enum.length} values (listed below)`);
    }
    const reqs = (alts: Json[]) => alts.map((a) => arr(isObj(a) ? a.required : []).map((r) => name(String(r))).join(" and "));
    if (Array.isArray(n.anyOf) && n.anyOf.every(requiredOnly)) c.push(`needs at least one of ${reqs(n.anyOf).join(", ")}`);
    if (Array.isArray(n.oneOf) && n.oneOf.every(requiredOnly)) c.push(`needs exactly one of ${reqs(n.oneOf).join(", ")}`);
    if (isObj(n.not)) {
      if (Array.isArray(n.not.required)) c.push(`never ${reqs([n.not])[0]} together`);
      if (Array.isArray(n.not.anyOf)) c.push(`never together: ${reqs(n.not.anyOf).join("; ")}`);
    }
    return c;
  }

  /** Each example once: a valid one at its first place (an alternative repeating the node's own example adds
   * nothing); an invalid one with the distinct rules it breaks joined. */
  function distinctExamples(xs: Example[]): Example[] {
    const out = new Map<string, Example>();
    for (const x of xs) {
      const k = `${x.valid}${JSON.stringify(x.json)}`;
      const had = out.get(k);
      if (!had) out.set(k, { ...x });
      else if (!x.valid && x.note && !had.note?.split("; ").includes(x.note)) had.note = had.note ? `${had.note}; ${x.note}` : x.note;
    }
    return [...out.values()];
  }

  function examplesOf(n: Obj, note?: string): Example[] {
    return [
      ...arr(n.examples).map((json) => ({ json, valid: true, ...(note ? { note } : {}) })),
      ...arr(n.invalidExamples).map((it) => ({ json: isObj(it) ? it.json! : null, valid: false, note: isObj(it) ? String(it.error) : "" })),
    ];
  }

  /** Marks a node and the schemas inside it that are not positions of their own (property names, branches, `not`;
   * with `deep` also items and map values) as shown on `pageOf`. */
  function claim(ptr: string, pageOf: string, deep: boolean) {
    const n = json(ptr);
    rendered.add(ptr);
    if (n.$ref !== undefined) placed.set(ptr, pageOf);
    const d = defName(n.$ref);
    if (d && !isNamed(d)) claim(`/$defs/${esc(d)}`, pageOf, deep);
    const subs = ["propertyNames", "not", "contains", ...(deep ? ["items", "additionalProperties"] : [])];
    for (const k of subs) if (isObj(n[k])) claim(`${ptr}/${k}`, pageOf, deep);
    for (const k of ["oneOf", "anyOf"] as const) arr(n[k]).forEach((_, i) => claim(`${ptr}/${k}/${i}`, pageOf, deep));
    if (isObj(n.not) && Array.isArray(n.not.anyOf)) n.not.anyOf.forEach((_, i) => rendered.add(`${ptr}/not/anyOf/${i}`));
  }

  /** Makes the entry of one position and, below it, the entries of its children on the same walk. */
  function place(ptr: string, kind: Entry["kind"], path: string, pageId: string | undefined, required: boolean | undefined, parent: Entry | undefined, typeName?: string): Entry | undefined {
    const own = json(ptr);
    const d = defName(own.$ref);
    const inlinedName = d && !isNamed(d) ? d : undefined;
    const inlinedPtr = inlinedName ? `/$defs/${esc(inlinedName)}` : undefined;
    const inl = inlinedPtr ? json(inlinedPtr) : undefined;
    const pageOf = pageId ?? pageForPath(path);
    if (own.$ref !== undefined) placed.set(ptr, pageOf);
    const eff: Obj = { ...(inl ?? {}), ...own };
    if (inl) delete eff.$ref;

    // alternatives (oneOf/anyOf branches that are values, not `required` lists)
    const altNodes: [string, Obj][] = [];
    for (const k of ["oneOf", "anyOf"] as const) {
      arr(eff[k]).forEach((alt, i) => {
        if (!requiredOnly(alt)) altNodes.push([`${inlinedPtr && !(k in own) ? inlinedPtr : ptr}/${k}/${i}`, alt as Obj]);
      });
    }
    const altExamples: Example[] = [];
    const alternatives: Alternative[] = altNodes.map(([ap, a]) => {
      const ad = defName(a.$ref);
      const aj: Obj = ad && !isNamed(ad) ? { ...json(`/$defs/${esc(ad)}`), ...a } : a;
      if (ad && !isNamed(ad)) claim(`/$defs/${esc(ad)}`, pageOf, false);
      const t = typeOf(a);
      altExamples.push(...examplesOf(aj, `as ${t.replace(/\{\{type:([^}]+)\}\}/g, "$1")}`));
      const desc = typeof aj.description === "string" ? aj.description : undefined;
      return { type: t, constraints: constraintsOf(aj), ...(desc ? { description: desc } : {}) };
    });

    const own1 = examplesOf(own);
    // an inlined entry's examples follow the use site's own (zod would replace them; the reference shows both)
    const seen = new Set(own1.map((x) => `${x.valid}${JSON.stringify(x.json)}`));
    const fromDef = inl ? examplesOf(inl).filter((x) => !seen.has(`${x.valid}${JSON.stringify(x.json)}`)) : [];
    const names = isObj(eff.propertyNames) ? examplesOf(eff.propertyNames) : [];
    const docOwn = typeof own.doc === "string";
    const bareRef = d !== undefined && Object.keys(own).every((k) => k === "$ref");
    const entry: Entry = {
      kind,
      pointer: typeName ? `/$defs/${esc(typeName)}` : ptr,
      path,
      paths: [],
      page: pageOf,
      heading: typeName ? `\`${typeName}\` type` : "`" + path + "`" + eachSuffix(path),
      anchor: "",
      node: own,
      ...(inlinedName ? { inlined: { name: inlinedName, json: inl! } } : {}),
      ...(d && isNamed(d) ? { named: d } : {}),
      ...(required !== undefined ? { required } : {}),
      description: typeof eff.description === "string" ? eff.description : "",
      ...(typeof eff.doc === "string" ? { doc: eff.doc } : {}),
      ownDoc: docOwn || (bareRef && typeof eff.doc === "string"),
      examples: distinctExamples([...own1, ...fromDef, ...altExamples]),
      keyExamples: names,
      ...(typeof eff.knownValues === "string" ? { knownValues: eff.knownValues } : {}),
      ...(isObj(eff.propertyNames) && typeof eff.propertyNames.knownValues === "string" ? { keyKnownValues: eff.propertyNames.knownValues } : {}),
      ownExamples: own1.some((e) => e.valid) || fromDef.some((e) => e.valid),
      spec: arr(eff.spec).map(String),
      since: (typeof eff.since === "string" ? eff.since : versions[0]) as Version,
      deprecated: eff.deprecated === true,
      ...("default" in eff && kind !== "type" ? { default: eff.default } : {}),
      type: typeOf(own),
      constraints: constraintsOf(eff),
      alternatives,
      children: [],
      ...(parent ? { parent } : {}),
    };
    if (bareRef && d && isNamed(d)) {
      // a bare use of a named entry: its documentation is the entry's
      const dj = json(`/$defs/${esc(d)}`);
      if (typeof dj.description === "string") entry.description = dj.description;
      if (typeof dj.doc === "string") {
        entry.ownDoc = true;
      }
      if (arr(dj.examples).length > 0) entry.ownExamples = true;
    }
    claim(ptr, pageOf, false);
    if (inlinedPtr) claim(inlinedPtr, pageOf, false);
    entries.push(entry);
    byPointer.set(entry.pointer, entry);
    if (d && isNamed(d)) return entry; // documented under its own name

    // children: positions inside this node, unless they go through a named entry
    const kids = childPositionsShallow(typeName ? `/$defs/${esc(typeName)}` : ptr);
    for (const c of kids) {
      const cj = json(c.ptr);
      const cd = defName(cj.$ref);
      const cPath = c.path(path);
      const hasOwnChildren = childPositionsShallow(c.ptr).length > 0;
      const needsEntry =
        c.kind === "property" || hasDocKeys(cj) || (cd !== undefined && !isNamed(cd) && (hasDocKeys(json(`/$defs/${esc(cd)}`)) || hasOwnChildren)) || (cd === undefined && hasOwnChildren);
      if (needsEntry) {
        const e = place(c.ptr, c.kind, cPath, pageId, c.required, entry);
        if (e) entry.children.push(e);
      } else {
        claim(c.ptr, pageOf, true);
        const t = typeOf(cj);
        const desc = typeof cj.description === "string" ? cj.description : undefined;
        entry.inner = { what: c.kind === "item" ? "Items" : "Values", type: t, ...(desc ? { description: desc } : {}) };
        const ic = constraintsOf(cj);
        if (ic.length) entry.constraints.push(...ic.map((x) => `${c.kind === "item" ? "each item" : "each value"} ${x}`));
      }
    }
    return entry;
  }

  /** Child positions of one node, without going through a named entry. */
  function childPositionsShallow(ptr: string): ReturnType<typeof childPositions> {
    const n = json(ptr);
    const d = defName(n.$ref);
    if (d && isNamed(d)) return [];
    const out: ReturnType<typeof childPositions> = [];
    if (d) out.push(...childPositionsShallow(`/$defs/${esc(d)}`));
    const req = new Set(arr(n.required).map(String));
    if (isObj(n.properties)) {
      for (const k of Object.keys(n.properties)) {
        out.push({ ptr: `${ptr}/properties/${esc(k)}`, kind: "property", name: k, required: req.has(k), path: (p) => (p === "" ? k : `${p}.${k}`) });
      }
    }
    if (isObj(n.items)) out.push({ ptr: `${ptr}/items`, kind: "item", path: (p) => `${p}[]` });
    if (isObj(n.additionalProperties)) out.push({ ptr: `${ptr}/additionalProperties`, kind: "value", path: (p) => `${p}.*` });
    for (const k of ["oneOf", "anyOf"] as const) {
      arr(n[k]).forEach((alt, i) => {
        if (!requiredOnly(alt)) out.push(...childPositionsShallow(`${ptr}/${k}/${i}`));
      });
    }
    return out;
  }

  // the root members, page by page; the root itself is shown on the index page
  const root = json("");
  rendered.add("");
  const rootReq = new Set(arr(root.required).map(String));
  for (const k of Object.keys(isObj(root.properties) ? root.properties : {})) {
    place(`/properties/${esc(k)}`, "property", k, undefined, rootReq.has(k), undefined);
  }
  // named entries, each once all its uses are placed
  const pendingNamed = Object.keys(defs).filter(isNamed);
  while (pendingNamed.length > 0) {
    const i = pendingNamed.findIndex((d) => usedOn(d).every((p) => p !== undefined));
    if (i < 0) throw new Error(`cannot place ${pendingNamed.join(", ")}: uses not reached: ${pendingNamed.flatMap((d) => (refNodes.get(d) ?? []).filter((p) => !placed.has(p))).join(" ")}`);
    const [d] = pendingNamed.splice(i, 1);
    const ps = new Set(usedOn(d) as string[]);
    const home = homeOverride[d] ?? (ps.size === 1 ? [...ps][0] : "types");
    named.set(d, home);
    place(`/$defs/${esc(d)}`, "type", d, home, undefined, undefined, d);
  }
  for (const d of Object.keys(defs)) if (!refCount.has(d)) throw new Error(`$defs/${d} is used nowhere`);

  // order: page order, then the walk order within a page (members first, named entries after, in $defs order)
  const pageIndex = new Map(pages.map((p, i) => [p.id, i]));
  const defOrder = new Map(Object.keys(defs).map((d, i) => [d, i]));
  const order = new Map(entries.map((e, i) => [e, i]));
  const typeRank = (e: Entry) => (topType(e) ? 1 : 0);
  entries.sort((a, b) => pageIndex.get(a.page)! - pageIndex.get(b.page)! || typeRank(a) - typeRank(b) || typeOrder(a) - typeOrder(b) || order.get(a)! - order.get(b)!);
  function topType(e: Entry): Entry | undefined {
    let t: Entry | undefined = e;
    while (t?.parent) t = t.parent;
    return t?.kind === "type" ? t : undefined;
  }
  function typeOrder(e: Entry) {
    const t = topType(e);
    return t ? defOrder.get(t.path)! : -1;
  }

  // every path at which an entry's node applies
  for (const e of entries) {
    const full = e.kind === "type" ? [] : (ptrPaths.get(e.pointer) ?? []);
    e.paths = [e.path, ...full.filter((p) => p !== e.path)];
  }
  // for a named entry, the paths that use it
  return { version, schema, nodes, entries, named, rendered, fullPaths, byPointer };
}

/** The canonical entry for each full path of a file (for an example's `covers`). */
export function entryAtPath(model: Model, path: string): Entry | undefined {
  const ptrs = model.fullPaths.get(path) ?? [];
  for (const p of ptrs) {
    const e = model.byPointer.get(p);
    if (e) return e;
  }
  return undefined;
}

/** The uses of a named `$defs` entry: the entries whose node refers to it. */
export function usesOf(model: Model, d: string): Entry[] {
  return model.entries.filter((e) => e.named === d || e.alternatives.some((a) => a.type.includes(`{{type:${d}}}`)) || e.inner?.type.includes(`{{type:${d}}}`) || e.type.includes(`{{type:${d}}}`));
}
