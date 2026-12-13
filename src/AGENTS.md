# src/: the zod source of the schema

`schema.ts` is the only place the schema is edited. Its header comment states the conventions; the helpers
`unique` and `has` near the top are the exemplars.

- Every object is `z.strictObject`, every exclusive choice `z.xor`, every schema (and every property) has a
  `.meta({ description })`; `tools/check` fails on a missing description. A schema with a metadata `id` becomes a
  `$defs` entry: renaming an id renames a published `$defs` name.
- A JSON Schema keyword zod does not generate (`uniqueItems`, `not` on property names, `required` under
  `anyOf`/`oneOf`/`not`) goes into `.meta()` **and** is enforced by a `.refine()` that checks the same thing. Then
  add an invalid case to `testdata/schema/<version>/invalid/` that only that rule rejects: the checker proves zod and the
  JSON Schema agree on it.
- `z.int()` bounds of ±(2⁵³−1) are dropped from the JSON Schema by `tools/schema-json.ts`; zod alone keeps them.
  Any other difference between the two is a bug.
- Five versions come from this file (D281, D303, D308, D311, D322): 0.4 (`KblFile04`), 0.5 (`KblFile05`), 0.6 (`KblFile06`), 0.7 (`KblFile07`) and 0.8 (`KblFile08`). `versions`, `schemas` and
  `schemaPath`/`schemaId` are keyed by version. 0.5 `.extend()`s the 0.4 objects on the path to its new member
  (`TargetsWindows05`, `Targets05`) and copies their `.meta()`, so their `$defs` names stay; 0.6 does the same for
  every object with an `onLoss` (`OnLoss06` with the kind list `lossKinds06`, `withOnLoss06`, `Targets06`), and 0.7 again (`lossKinds07` built with `insertKind`, `OnLoss07`, `Targets07`, and the
  published description of `extensions`), and 0.8 again (`lossKinds08`, `OnLoss08`, `withOnLoss08`, `Targets08`, which
  also holds the new `targets` members; new families are appended as lists of their own, as `insertKind` only adds to an
  existing family); everything else is
  shared. A shared schema edited changes both files: only documentation keys may change in a shared part, and a new
  member of a later version goes into an extended copy, never into the 0.4 object. A released version is frozen: an edit that changes its schema file fails
  `npm test` (pinned hash). Give a new member `since: "<version>"`.
- Each platform target edits only its own object (`TargetsWindows`, `TargetsMacos`, `TargetsXkb`,
  `TargetsAndroid`, `TargetsAndroidime`, `TargetsIos`, `TargetsChromeos`, `TargetsKeyman`, and in the 0.8 section
  `TargetsQmk`, `TargetsKanata`, `TargetsDof`, `TargetsAkl`, with `TargetsHostLayout` and `RemapLayer` shared by both) and its own kind
  list (`lossKinds<Name>`), so two targets never edit the same lines. The touch core (keys, touch layers,
  `lossKindsTouch`) belongs to the spec core; a target that needs a change there asks for it.
## Documentation keys

Next to `description`, each schema may carry documentation in `.meta()` (typed by the `GlobalMeta` augmentation at
the top of `schema.ts`). The published schema leaves these keys out (`docKeys` in `tools/schema-json.ts`), so they
can be improved after a version is released without changing its frozen file; `description` and `title` stay in
it and freeze with the version.

| key | what | checked by `npm test` |
|---|---|---|
| `doc` | Markdown: meaning, default, interactions, the SPEC §19 rules that concern the field | — |
| `examples` | values valid at this position: whole values of this schema, never fragments | each accepted by the node's zod schema and by the published JSON Schema at the node's pointer |
| `invalidExamples` | `{ json, error }`: a value a writer might try and the rule it breaks (`error`, one short sentence) | each rejected by both |
| `spec` | sections that define the field: `"SPEC.md §8"`, `"targets/windows.md §1"`, `"coverage/kmn.md §3"` | the file has that numbered heading |
| `since` | the version that added the field; absent = `"0.4"` | a version of `versions` |
| `knownValues` | the id of a list of known values (labels for editors and messages; D285, `tools/known-values.ts`); the schema still decides what is valid | the id names a list, and every value of it is accepted at this node by zod and the JSON Schema |
| `deprecated` | still accepted, not to be written; a JSON Schema keyword, so it **stays** in the published schema | — |

- Put the keys on the property where it is used (`Id.meta({ description, doc, examples })`), unless they hold for
  every use of a shared `$defs` entry (`PositionId`'s examples). A `.meta()` copy inherits every key of the schema
  it copies except `id`; in the JSON a use site holds only the keys that differ from the entry, next to its `$ref`.
  So an `examples` list on a use site replaces the entry's for that use; it is not added to it.
- `.meta()` goes last in a chain (`.refine()` returns a new schema without it), as for `description`.
- Whole-file examples for the reference pages go in `examples/reference/<page>.kbl.json`; they are checked like
  `examples/*.kbl.json` (zod, JSON Schema, the checker's §19 subset).
- Adding documentation keys never changes `schema/<version>/kbl.schema.json`: `npm run gen` must leave it as it was.
- The keys are rendered by `tools/gen-docs.ts` into `reference/` and `llm/` (`npm run docs`). `npm test` requires
  every property to have its own `doc` (a property that is only a `$ref` uses its `$defs` entry's) and an example (its
  own, or its `$defs` entry's for a `$ref` property), every `$defs` entry a `doc` and an example; documentation keys on
  a node no page shows (deep inside a `not`, say) fail. Exemptions go in `exempt` in `tools/gen-docs.ts`, with a reason.

## Other rules

- Cross-field rules (references, layer overlap, unique scan codes: SPEC §19) do not belong here; they go in
  `tools/check`.
- `z.compile()` is not used: the checker is no hot path. Where the zod skill's performance rules suggest otherwise,
  this file wins.

After an edit: `npm run gen`, then `npm test`, then commit `src/schema.ts` and the generated `schema/*/kbl.schema.json`
together.

zod help: the zod documentation (https://zod.dev, Zod 4), or a zod skill or docs server if your setup has one (ask
it about zod only, never about Windows or the format).
