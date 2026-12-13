# kbl-spec: agent instructions

The specification of `.kbl.json`, YAKBD's keyboard-layout format: prose, a JSON Schema generated from a zod source,
and a checker. The Go tool that converts and compiles these files is the sibling repository
`yakbd/yakbd-cli`; it implements this specification and sends its questions back as notes.

## Commands

Run everything from the repository root, on Node.js 22 (`engines` `>=22 <23` with `engine-strict`: `npm ci` refuses
other majors).

    npm ci                           # exact pins from package-lock.json
    npm test                         # tsc + schema freshness + tools/check + docs freshness; this is what CI runs
    npm run gen                      # after editing src/schema.ts: rewrite schema/<version>/kbl.schema.json (0.4 to 0.8)
    npm run check                    # checker only (examples, schema cases, cross-document checks)
    npm run docs                     # rewrite the generated reference/ and llm/ (after any doc, schema or SPEC edit)
    npx tsx tools/gen-schema.ts --check   # schema freshness only
    npx tsx tools/gen-known-values.ts     # rewrite data/known-values/*.json from their sources (then npm run docs)

CI (`.github/workflows/validate.yml`) runs `npm ci && npm test` on push to `main` only when a filtered path changes
(`src/`, `schema/`, `examples/`, `testdata/`, `tools/`, `data/`, `targets/`, `coverage/`, `reference/`, `llm/`, `SPEC.md`,
`COMPATIBILITY.md`, package files, the workflow); a push that touches none of them (root docs only), and every push to another branch, starts no run. Start
one by hand with `gh workflow run validate.yml --ref <branch>`. Push in batches.

## Which text wins

- `SPEC.md` is the normative format text. `targets/windows.md` and `targets/windows-install.md` are normative for
  the Windows target (§10 of the install text is informative); `targets/windows-default-vk.tsv` is Table A and is
  normative over the summary in `targets/windows.md`. The same holds for each other target's `targets/<target>.md`
  and its position table (SPEC §16, D109).
- The schema checks structure only; the cross-field rules of SPEC §19 live in prose and partly in `tools/check`.
- `src/schema.ts` is the only edited schema source; every `schema/<version>/kbl.schema.json` is generated from it
  and committed.
- Versions (SPEC §1.1, D281, D303, D308, D311, D322): the source writes **0.4** (tag `v0.4.0`), **0.8** (0.7 plus
  `targets.hostLayout`, `targets.qmk`, `targets.kanata` and their loss kinds, D322 to D326), **0.7** (0.6 plus eight loss
  kinds, a default rule and six integer maxima, D311, D319, D320), **0.6** (0.5 plus the loss kind `klc.importPinsDropped`) and **0.5** (0.4 plus
  `targets.windows.indicatorIcon`); the previews 0.1–0.3 were withdrawn. A released version is frozen: the checker
  pins the hash of its schema file (`frozen`, set at release). Pages publishes `main`, and `schema/latest/` is the
  newest `schema/<version>/` there, so a next minor version goes to `main` only when the owner says so (0.5 did, D303; 0.6, D308; 0.7, D311; 0.8, D322).
- Record every format design decision as the next numbered entry of `DECISIONS.md`, with its reason; a later
  entry that changes an earlier one says so. Entries are never renumbered. Questions for the owner go to
  `OPEN-QUESTIONS.md`, each with a recommendation.
- When SPEC and the schema disagree, SPEC wins and the schema is the bug (D101, `COMPATIBILITY.md`).
  If the fix changes which files are accepted, record it in `DECISIONS.md` and the `STATUS.md` changelog.

## Gotchas

- Edited a source of a known-values list (`data/known-values/sources/`, `targets/windows-vk-names.tsv`) without
  `npx tsx tools/gen-known-values.ts` and `npm run docs` -> `npm test` fails "is not what tools/gen-known-values.ts makes".
- Edited `src/schema.ts` without `npm run gen` -> `npm test` fails "is not what src/schema.ts generates". Commit
  the source and the generated file together.
- Edited `src/schema.ts`, SPEC.md, `targets/`, COMPATIBILITY.md or an example without `npm run docs` -> `npm test`
  fails "is not what tools/gen-docs.ts generates". `reference/` and `llm/` are generated: never edit them by hand;
  after a merge or rebase conflict in them, take either side and run `npm run docs`.
- Added or renamed a loss kind or a default rule -> update all of: SPEC §17.3, the schema's `onLoss` kinds (each
  target's kinds in its own list, `lossKindsMacos`, `lossKindsXkb`, …; the touch core's in `lossKindsTouch`), and
  the "Rule index" of the target's document (`targets/<target>.md`); `tools/check` fails on any mismatch. A loss
  kind named in `targets/` or `coverage/` must be defined in SPEC.
- `npm test` fails "<version> is frozen" -> an edit to `src/schema.ts` changed a released schema. Only a recorded bug
  fix of that version may change it (then update the pinned hash `frozen` in `tools/check/main.ts`); anything
  else waits for the next minor version.
- The checker reads those tables and headings by their text shape: reformatting a loss-kind row of SPEC §17.3 or
  the `## 1. Rule index` heading breaks `npm test` (formats in `tools/AGENTS.md`).
- Added a schema property -> mention its name in `SPEC.md` (checked) and give it a description (checked).
- Documenting a field -> the documentation keys `doc`, `examples`, `invalidExamples`, `spec`, `since` in its `.meta()`
  (`src/AGENTS.md`); they are not part of the published schema, and every example is validated by `npm test`.
- Changed the shape of the format (schema, `targets.*`, loss kinds, default rules) -> add a line to the
  changelog at the end of `STATUS.md` naming the commit; the tool repository follows that changelog.
- New example in `examples/` -> it must pass zod, the JSON Schema and the checker's §19 subset; list it in `STATUS.md`.
- The schema `$id`s (`https://yakbd.github.io/kbl-spec/schema/<version>/kbl.schema.json`) serve the copies that
  `.github/workflows/pages.yml` last published; it publishes only `schema/` plus a generated `schema/latest/` (D106),
  so never commit `schema/latest/`. Validate against the local files. Keep the `$id`s as they are (D100).
- Examples are 0.4 files (a 0.5 example only to show a 0.5 member); the tool repository copies them. The schema's
  shapes are also tested by `testdata/schema/<version>/`.
- A change that would make a valid file of a released version (0.4, then 0.5) invalid or change its meaning is not a change of that version:
  it waits for a new minor version with its own schema path (`COMPATIBILITY.md`). This includes the default rules
  and the position tables. Bug fixes (a schema that follows SPEC, a rule that follows its text) are the exception.

## Clean room (binding)

- Sources allowed: this repository, the clean YAKBD reference specification (the version `CLEAN-ROOM.md` names),
  and public pages and repositories (CLDR `keyboards/`, the LDML Part 7 text, zod, Node.js, Unicode data files).
  Without the reference specification, a Windows fact needs a public source or a measurement (the organisation's
  [`CONTRIBUTING.md`](https://github.com/yakbd/.github/blob/main/CONTRIBUTING.md)).
- Every Windows DLL, Windows behaviour, installation and `.klc` fact comes from the reference specification and is
  cited by section ("dll §4.2", "wb", "klc", "inst"; key at the top of `targets/windows.md`). Never read Windows
  source, leaked code, decompiled or disassembled material, Wine or ReactOS.
- A fact the reference specification does not give is not supplied from memory: add it to `OPEN-QUESTIONS.md` with
  a recommendation.
- Record what you read in `CLEAN-ROOM.md` (reference-spec sections, and any part of it beyond its specification
  documents that you opened).
- Describe CLDR in your own words and link to it; do not copy its prose.
- macOS and Linux (D111): any public source may be read (docs, public repositories, source of any licence, public
  header mirrors), never copy code or long prose; record every source in `CLEAN-ROOM.md` under its platform's
  subsection. Fixtures only from openly licensed corpora; platform-owned layouts are never committed.

## Repository rules

- No Python, anywhere. Tooling is TypeScript here and Go in the tool repository.
- Visibility and GitHub Pages are the owner's: never change them. From `v0.4.0` on, the specification's tags and
  releases are never moved or deleted; the release agent tags a version and makes its release as `RELEASES.md` says
  (the previews before 0.4 were withdrawn with their tags and releases, D281).
- Licence MIT-0 (`LICENSE`). Third-party material keeps its licence and gets an entry in `NOTICE`; CLDR fixtures
  stay unmodified in `testdata/third_party/` with the Unicode License v3 text.
- Windows tests run on disposable VMs outside this repository; their results are recorded in
  `targets/windows-vm-tests.md`. Do not mark anything "verified on Windows" without such a run.
- GitHub API: do not poll `gh` in a loop. Wait for a CI run with one `gh run watch <id> --exit-status`; on 403 or
  "rate limit", read the reset time from `gh api rate_limit` and wait.

## Documentation and the website

- People read the documentation on the website, https://yakbd.github.io/ (repository `yakbd/yakbd.github.io`). It
  fetches this repository's reference files (SPEC.md, `targets/*.md`, `coverage/`, COMPATIBILITY.md, STATUS.md,
  DECISIONS.md) at the commit pinned in its `sources.json`; the format's introduction (`/spec/`) is a page of the
  website itself. `README.md` stays a short front door: one sentence, the targets list, links to the site's pages.
  Explanatory text goes into the document it belongs to or a website page, not into the README.
- **Part of every tagged version** (and of every change on `main` that adds, removes or changes what the format
  can express): update this repository's documents (README targets list, `STATUS.md`, the documents the change
  touches) and prepare the website change in `yakbd/yakbd.github.io`: re-pin `kbl-spec` in `sources.json` to the
  version's commit, add or update the pages the change needs (a new target gets its spec and coverage pages, a new
  fetched file its entry in `sources.json`), and update the landing page's platform list and `/spec/` page. The
  release agent tags; its release follows `RELEASES.md`. A version is not finished while the website still describes the
  previous one.

## Schema and checker work

Rules for `src/` and `tools/` are in `src/AGENTS.md` and `tools/AGENTS.md`; schema test cases in
`testdata/AGENTS.md`. For zod questions use the zod documentation (https://zod.dev), or a zod skill or docs server if your
setup has one. Where they and this repository differ, this repository's files win.

## Keeping this file current

Rewrite a rule where it stands when it changes; history stays in git. Keep this file under 150 lines.
