// Lists of known values (D285): labels for the values of a field, for editors and messages. A field names its list
// with the documentation key `knownValues` (src/schema.ts); the field's schema decides what is valid, so a list never
// makes a value valid or invalid. A field with `enum` or `const` is closed and its list only adds labels; any other
// field is open, and a valid value the list lacks is still valid.
//
// Each list is a committed file `data/known-values/<file>.json` in the shape `KnownValuesFile`, made by
// tools/gen-known-values.ts from the committed sources under `data/known-values/sources/` (or, for `windowsVk`, from
// `targets/windows-vk-names.tsv`). `buildLists()` is that build; the checker compares its result with the committed
// files, so `npm test` needs no network. tools/gen-docs.ts publishes all lists as `schema/<version>/kbl.known-values.json`.
import { readFileSync } from "node:fs";
import * as z from "zod";

const Source = z.strictObject({
  name: z.string().min(1).meta({ description: "The source, with its edition or section." }),
  url: z.url().optional().meta({ description: "Where it is published." }),
  date: z.iso.date().optional().meta({ description: "The date of the edition used." }),
});

const KnownValue = z.strictObject({
  value: z.union([z.string().min(1), z.int()]).meta({ description: "The value as the field holds it (a JSON string or integer)." }),
  label: z.string().min(1).max(80).meta({ description: "English label, at most 80 characters." }),
  tag: z.string().min(1).optional().meta({ description: "A BCP 47 language tag that the value stands for (LANGIDs)." }),
});

const ordered = (vs: { value: string | number }[]) =>
  vs.every((x, i) => i === 0 || compare(vs[i - 1].value, x.value) < 0);

/** Integers by number, strings by UTF-16 code units (the order of `values`). */
export function compare(a: string | number, b: string | number): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  const [x, y] = [String(a), String(b)];
  return x < y ? -1 : x > y ? 1 : 0;
}

export const KnownValuesFile = z
  .strictObject({
    id: z.string().regex(/^[a-z][A-Za-z0-9]*$/).meta({ description: "The list id that `knownValues` names." }),
    title: z.string().min(1),
    sources: z.array(Source).min(1),
    values: z
      .array(KnownValue)
      .min(1)
      .refine(ordered, { error: "values are unique and ordered by value" }),
  })
  .meta({ description: "One list of known values (tools/known-values.ts)." });
export type KnownValuesFile = z.infer<typeof KnownValuesFile>;

/** The lists and their committed files. */
export const listFiles: Record<string, string> = {
  windowsLangId: "data/known-values/windows-langid.json",
  windowsVk: "data/known-values/windows-vk.json",
  windowsKeyboardType: "data/known-values/windows-keyboard-type.json",
};

export const lcidSource = "data/known-values/sources/ms-lcid.tsv";
export const ianaSource = "data/known-values/sources/iana-subtags.tsv";
export const keyboardTypeSource = "data/known-values/sources/windows-keyboard-types.tsv";
export const vkSource = "targets/windows-vk-names.tsv";

/** The data rows of a TSV file with `#` comment lines and a header line. */
export function tsv(path: string): Record<string, string>[] {
  const lines = readFileSync(path, "utf8").split("\n").filter((l) => l !== "" && !l.startsWith("#"));
  const head = lines[0].split("\t");
  return lines.slice(1).map((l) => Object.fromEntries(l.split("\t").map((c, i) => [head[i], c])));
}

/** The comment lines of a TSV file. */
const comments = (path: string) => readFileSync(path, "utf8").split("\n").filter((l) => l.startsWith("#"));

// ---- windowsLangId ----

/** A BCP 47 tag of the forms the MS-LCID table uses: language, script, region, variants. */
export function parseTag(tag: string): { language: string; script?: string; region?: string; variants: string[] } | undefined {
  const m = /^([a-z]{2,3})(?:-([A-Z][a-z]{3}))?(?:-([A-Z]{2}|[0-9]{3}))?((?:-(?:[a-z0-9]{5,8}|[0-9][a-z0-9]{3}))*)$/.exec(tag);
  if (!m) return undefined;
  return { language: m[1], script: m[2], region: m[3], variants: m[4] ? m[4].slice(1).split("-") : [] };
}

/** The subtag records of the IANA extract: `<type>:<subtag>` → first Description. */
export function ianaNames(): { fileDate: string; names: Map<string, string> } {
  const date = comments(ianaSource).map((l) => /File-Date: ([0-9-]+)/.exec(l)?.[1]).find((d) => d !== undefined);
  if (!date) throw new Error(`${ianaSource}: no File-Date comment`);
  const names = new Map<string, string>();
  for (const r of tsv(ianaSource)) names.set(`${r.type}:${r.subtag}`, r.description);
  return { fileDate: date, names };
}

/** A description without a trailing qualifier in parentheses: "Modern Greek (1453-)" → "Modern Greek",
 * "Swahili (macrolanguage)" → "Swahili" (a stated rule of this generator, D285). */
export const plainName = (d: string) => d.replace(/ \([^()]*\)$/, "");

/** Why a row of the MS-LCID table is not in the list, or undefined when it is kept. */
export function lcidDropped(r: Record<string, string>): string | undefined {
  const v = parseInt(r.langid, 16);
  if (r.langid === "0C00") return undefined;
  if (r.langid === "1000" || r.langid === "1400") return "reserved for locales without an LCID (windows.registrationInvalid)";
  if (v >= 0x2000 && v <= 0x4c00 && (v & 0x3ff) === 0) return "transient (windows.registrationInvalid)";
  if (/reserved/i.test(r.note)) return "marked reserved";
  if (r.tag === "") return "no language tag";
  if (r.tag.startsWith("qps-")) return "pseudo-locale";
  const t = parseTag(r.tag.replace(/_tradnl$/, ""));
  if (!t) return "a tag form the generator does not read";
  if (!t.region) return "no region (a neutral language)";
  return undefined;
}

/** The subtags whose names the kept LANGID rows need: `<type>:<subtag>`. */
export function lcidSubtags(): string[] {
  const out = new Set<string>();
  for (const r of tsv(lcidSource)) {
    if (lcidDropped(r) !== undefined || r.langid === "0C00") continue;
    const t = parseTag(r.tag.replace(/_tradnl$/, ""))!;
    out.add(`language:${t.language}`);
    if (t.script) out.add(`script:${t.script}`);
    if (t.region) out.add(`region:${t.region}`);
    for (const v of t.variants) out.add(`variant:${v}`);
  }
  return [...out].sort();
}

function langIdList(): KnownValuesFile {
  const { fileDate, names } = ianaNames();
  const name = (k: string) => {
    const d = names.get(k);
    if (d === undefined) throw new Error(`${ianaSource}: no ${k}; run tools/gen-known-values.ts --iana <registry file>`);
    return plainName(d);
  };
  const values: KnownValuesFile["values"] = [];
  for (const r of tsv(lcidSource)) {
    if (lcidDropped(r) !== undefined) continue;
    if (r.langid === "0C00") {
      values.push({ value: "0C00", label: "Custom language (no LCID; needs localeName)" });
      continue;
    }
    const tradnl = r.tag.endsWith("_tradnl");
    const tag = r.tag.replace(/_tradnl$/, "");
    const t = parseTag(tag)!;
    const parts = [t.script && name(`script:${t.script}`), name(`region:${t.region}`), ...t.variants.map((v) => name(`variant:${v}`))].filter(Boolean);
    values.push({ value: r.langid, label: `${name(`language:${t.language}`)} (${parts.join(", ")})${tradnl ? ", traditional sort" : ""}`, tag });
  }
  values.sort((a, b) => compare(a.value, b.value));
  return {
    id: "windowsLangId",
    title: "Windows LANGIDs",
    sources: [
      { name: "[MS-LCID] Windows Language Code Identifier (LCID) Reference, revision 16.0, §2.2", url: "https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-lcid/63d3d639-7fd2-4afb-abbe-0d5b5551eef8", date: "2024-04-23" },
      { name: "IANA Language Subtag Registry (labels)", url: "https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry", date: fileDate },
    ],
    values,
  };
}

// ---- windowsVk and windowsKeyboardType ----

function vkList(): KnownValuesFile {
  const values = tsv(vkSource).map((r) => ({ value: r.name, label: `0x${r.vk_hex.toUpperCase()}` }));
  values.sort((a, b) => compare(a.value, b.value));
  return {
    id: "windowsVk",
    title: "Windows virtual keys",
    sources: [{ name: "targets/windows-vk-names.tsv (VK names without the VK_ prefix; the label is the value)", url: "https://github.com/yakbd/kbl-spec/blob/main/targets/windows-vk-names.tsv" }],
    values,
  };
}

function keyboardTypeList(): KnownValuesFile {
  const values = tsv(keyboardTypeSource).map((r) => ({ value: Number(r.value), label: r.label }));
  values.sort((a, b) => compare(a.value, b.value));
  return {
    id: "windowsKeyboardType",
    title: "Windows keyboard types (dwType)",
    sources: [{ name: "targets/windows.md §3 (dll §6.2 of the reference specification)", url: "https://yakbd.github.io/spec/windows#3-flags" }],
    values,
  };
}

/** Every list, built from the committed sources. */
export function buildLists(): KnownValuesFile[] {
  return [langIdList(), vkList(), keyboardTypeList()];
}

/** The text of a list file: two-space JSON, one value per line, final newline. */
export function listText(l: KnownValuesFile): string {
  const head = JSON.stringify({ id: l.id, title: l.title, sources: l.sources }, null, 2).replace(/\n}$/, "");
  return `${head},\n  "values": [\n${l.values.map((v) => "    " + JSON.stringify(v)).join(",\n")}\n  ]\n}\n`;
}

/** The committed lists. */
export function readLists(): KnownValuesFile[] {
  return Object.values(listFiles).map((f) => KnownValuesFile.parse(JSON.parse(readFileSync(f, "utf8"))));
}

/** The nodes that name a list: JSON Pointer (`#/$defs/WindowsRegistration/properties/langId`) → list id, in
 * document order. A use of a `$defs` entry holds the key only when it differs, so each pointer appears once. */
export function fieldLists(nodes: { pointer: string; json: Record<string, unknown> }[]): Map<string, string> {
  const out = new Map<string, string>();
  for (const n of nodes) if (typeof n.json.knownValues === "string") out.set("#" + n.pointer, n.json.knownValues);
  return out;
}

/** The text of schema/<version>/kbl.known-values.json: the fields that name a list, and every list. */
export function publishedListsText(version: string, fields: Map<string, string>, lists: KnownValuesFile[]): string {
  const f = [...fields].map(([p, id]) => `    ${JSON.stringify(p)}: ${JSON.stringify(id)}`).join(",\n");
  const ls = lists.map((l) => `    ${JSON.stringify(l.id)}: ` + listText(l).trimEnd().replaceAll("\n", "\n    ")).join(",\n");
  return `{\n  "specVersion": ${JSON.stringify(version)},\n  "fields": {\n${f}\n  },\n  "lists": {\n${ls}\n  }\n}\n`;
}
