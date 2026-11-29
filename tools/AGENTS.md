# tools/: schema generator and repository checker

- `schema-json.ts` makes the JSON Schema of each version from `src/schema.ts`: `published(v)` / `publishedText(v)`,
  the committed file without the documentation keys (`docKeys`), and `annotated(v)`, the same schema with them and
  every schema node with its JSON Pointer and the zod schema it was made from (`schemaNodes` is the walk). The
  checker validates the examples with it; a documentation generator reads the documentation from it.
- `gen-schema.ts` writes `schema/<version>/kbl.schema.json` for every version `src/schema.ts` exports (`npm run
  gen`); `--check` only compares and is part of `npm test`. Keep its output byte-stable: root keywords first,
  `$defs` last, two-space JSON, final newline. A released version's file must not change: the checker pins its
  SHA-256 (`frozen` in `check/main.ts`), set when the version is released (RELEASES.md).
- `check/main.ts` is the repository checker (`npm run check`). Its header lists its nine checks; keep that list
  true when you add one. It runs from the repository root and reads files by relative path.
- Targets are one list at the top of `check/main.ts` (`targets`: name, rule-index files, position table); a new
  build target adds a line there.
- The checker parses prose by shape, so these formats are contracts:
  - SPEC.md loss kinds: table rows starting `` | `family.name` | `` followed by `**fatal**`, `accept`, `warning`
    or `error`;
  - `## 1. Rule index` in every target document (`targets/windows.md`, `targets/windows-install.md`,
    `targets/<target>.md` of every other target), rules as backticked names in the first column, the section ending at
    the next `## `; they must equal the schema's `<target>Default.<rule>` kinds;
  - `targets/windows-vk-names.tsv` (first column = VK name) and `targets/windows-default-vk.tsv` (Table A);
  - the other position tables (SPEC §16): `#` comment lines, a header `position`, the target's code, …, `source`;
    positions and codes unique, every row with a source. A table that does not exist yet is skipped.
- It implements a subset of SPEC §19 (item 1 references, item 5 touch rules, §7.3 layer overlap). The
  SPEC text stays the definition; `yakbd validate` in the tool repository checks §19 too.
