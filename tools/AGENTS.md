# tools/: schema generator, documentation generator and repository checker

- `schema-json.ts` makes the JSON Schema of each version from `src/schema.ts`: `published(v)` / `publishedText(v)`,
  the committed file without the documentation keys (`docKeys`), and `annotated(v)`, the same schema with them and
  every schema node with its JSON Pointer and the zod schema it was made from (`schemaNodes` is the walk). The
  checker validates the examples with it; a documentation generator reads the documentation from it.
- `gen-schema.ts` writes `schema/<version>/kbl.schema.json` for every version `src/schema.ts` exports (`npm run
  gen`); `--check` only compares and is part of `npm test`. Keep its output byte-stable: root keywords first,
  `$defs` last, two-space JSON, final newline. A released version's file must not change: the checker pins its
  SHA-256 (`frozen` in `check/main.ts`), set when the version is released (RELEASES.md).
- `known-values.ts` holds the lists of known values (D285): their shape `KnownValuesFile`, the list files of
  `data/known-values/`, and `buildLists()`, which makes them from the committed sources (`data/known-values/sources/`,
  `targets/windows-vk-names.tsv`). `gen-known-values.ts` writes them and prints what changed; with `--iana <file>`
  it first rewrites the IANA extract from a downloaded registry. Nothing reads the network in `npm test`. A new list
  is a line in `listFiles`, a builder, and `knownValues: "<id>"` in the `.meta()` of the fields it labels.
- `check/main.ts` is the repository checker (`npm run check`). Its header lists its eleven checks (the last: enumerated values named in the prose agree with the schema); keep that list
  true when you add one. It runs from the repository root and reads files by relative path.
- `gen-docs.ts` writes the generated documentation (`npm run docs`; `--check` is part of `npm test`): `reference/<page>.md`,
  `llm/llms-full.txt`, `llm/llms-small.txt`, `llm/kbl-docs.json`, `llm/kbl-docs.schema.json`, `reference/known-values.md`
  (one table per list, then the layout DLL names of `data/windows-dll-names.txt`, a copy of yakbd-cli's list) and `schema/<version>/kbl.known-values.json` (the lists keyed by schema pointer, for editors). Its header lists its
  checks (documented nodes shown, unique anchors, links, SPEC sections linking their page, every example everywhere,
  the bundle against its schema, coverage). `docs/model.ts` places every position of a file on one page under one
  path (`.name`, `[]`, `.*`); a `$defs` entry used more than once is a named type. `docs/render.ts` renders pages,
  LLM files and bundle from that one model; `docs/bundle.ts` is the zod schema of the bundle (`kbl-docs/1`: add
  members as optional, a breaking change is `kbl-docs/2`); `docs/text.ts` has the anchors (github-slugger, as GitHub
  and the website make them) and the website routes (keep them equal to the site's `sources.json`).
- Generated output is deterministic: no dates, no commit ids, `compactJson`/`visibleJson` for every JSON shown
  (invisible characters as `\uXXXX`). A new reference page is a line in `pages` (`docs/model.ts`), with its whole-file
  example `examples/reference/<page>.kbl.json` (more as `<page>-<name>.kbl.json`) and a `Reference:` link in the
  SPEC section that defines it.
- Targets are one list at the top of `check/main.ts` (`targets`: name, rule-index files, position table, or `tables`
  for a target with one table per board, as `dof`); a new build target adds a line there.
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
