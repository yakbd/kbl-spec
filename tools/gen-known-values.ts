// Writes the lists of known values, data/known-values/<list>.json, from their committed sources (tools/known-values.ts)
// and prints what changed (`npx tsx tools/gen-known-values.ts`). `npm test` checks that the files are fresh.
//
// With `--iana <file>` it first rewrites data/known-values/sources/iana-subtags.tsv from a downloaded copy of the
// IANA Language Subtag Registry (https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry):
// the registry's File-Date and the first Description of every subtag the LANGID list uses. Nothing here reads the
// network.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { buildLists, ianaSource, lcidSubtags, listFiles, listText } from "./known-values.ts";

const at = process.argv.indexOf("--iana");
if (at >= 0) {
  const text = readFileSync(process.argv[at + 1], "utf8").replace(/\r\n/g, "\n").replace(/\n /g, " ");
  const [head, ...records] = text.split("\n%%\n");
  const date = /File-Date: (\S+)/.exec(head)?.[1];
  if (!date) throw new Error("no File-Date in the registry");
  const first = new Map<string, string>();
  for (const rec of records) {
    const type = /^Type: (\S+)$/m.exec(rec)?.[1];
    const sub = /^Subtag: (\S+)$/m.exec(rec)?.[1];
    const desc = /^Description: (.+)$/m.exec(rec)?.[1];
    if (type && sub && desc && !first.has(`${type}:${sub.toLowerCase()}`)) first.set(`${type}:${sub.toLowerCase()}`, desc.trim());
  }
  const rows = lcidSubtags().map((k) => {
    const [type, sub] = k.split(":");
    const d = first.get(`${type}:${sub.toLowerCase()}`);
    if (!d) throw new Error(`the registry has no ${k}`);
    return `${type}\t${sub}\t${d}`;
  });
  writeFileSync(
    ianaSource,
    [
      "# The first Description of every subtag used by data/known-values/windows-langid.json, from the IANA Language",
      "# Subtag Registry (https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry; CC0 1.0,",
      "# https://www.iana.org/help/licensing-terms). Rewritten by `npx tsx tools/gen-known-values.ts --iana <file>`.",
      `# File-Date: ${date}`,
      "type\tsubtag\tdescription",
      ...rows,
    ].join("\n") + "\n",
  );
  console.log(`wrote ${ianaSource}: ${rows.length} subtags, File-Date ${date}`);
}

for (const l of buildLists()) {
  const path = listFiles[l.id];
  const text = listText(l);
  const old = existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as { values: { value: unknown; label: string }[] }).values : [];
  const before = new Map(old.map((v) => [JSON.stringify(v.value), JSON.stringify(v)]));
  const after = new Map(l.values.map((v) => [JSON.stringify(v.value), JSON.stringify(v)]));
  for (const [k, v] of before) if (!after.has(k)) console.log(`${l.id}: - ${v}`);
  for (const [k, v] of after) if (before.get(k) !== v) console.log(`${l.id}: ${before.has(k) ? "~" : "+"} ${v}`);
  writeFileSync(path, text);
  console.log(`wrote ${path}: ${l.values.length} values`);
}
