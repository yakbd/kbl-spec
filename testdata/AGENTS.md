# testdata/: schema cases and third-party fixtures

- `schema/<version>/valid/*.kbl.json` must be accepted and `schema/<version>/invalid/*.kbl.json` rejected, by that
  version's zod schema and JSON Schema alike (`npm run check`). Versions: `0.4`, `0.5`, `0.6`, `0.7` and `0.8` (D281, D303, D308, D311, D322); a member of a later version gets a case in the earlier version's `invalid/`
  (`targets-windows-indicator-icon-in-0.4.kbl.json`, `klc-import-pins-dropped-in-0.5.kbl.json`, `windows-key-name-shared-in-0.6.kbl.json`).
- An invalid case breaks exactly one member of an otherwise valid file, and its name says which
  (`key-width-zero.kbl.json`). Start from `schema/<version>/valid/base.kbl.json`. A case that fails for a second
  reason proves nothing about the first; only the `kbl-*` cases break `kbl`.
- `schema/0.4/valid/boundaries.kbl.json` (and the `*-boundaries` cases of a target or the touch core) hold the
  edge values that must pass; add a boundary there when you add a bound.
- `third_party/cldr-release-49/` holds unmodified CLDR files under the Unicode License v3 (its `LICENSE` and
  `README.md`). Never edit them. New third-party files go in a folder of their own with their licence text and
  an entry in `NOTICE`.
- `formats/dof/*.dof` and `formats/akl/*.jsonc`: made-up layouts (never a third-party layout) in the `.dof` and akl.gg
  formats; `examples/dof-<name>.kbl.json` and `examples/akl-<name>.kbl.json` are what their imports write (`coverage/dof.md`,
  `coverage/akl.md`). The tool repository converts them and compares.
- `refs/{valid,invalid}/*.kbl.json`: schema-valid files for the reference checks of SPEC §19 item 1 (check 8);
  each invalid case has exactly one unresolved reference.
