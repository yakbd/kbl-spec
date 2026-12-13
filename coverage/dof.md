# Coverage: `.dof` → `.kbl.json`

Every part of a `.dof` file, with its home in `.kbl.json` or the loss kind that reports it (format `dof`, SPEC
§16.11). Importer and writer: `yakbd convert -from dof` / `-to dof`; the cells of positions, the fingering and the
layer names follow `targets/dof.md`. Files only: nothing is read from or written to a network.

## 1. Sources

`.dof` has no schema; libdof's README and its Rust model are the definition. This page follows **libdof at commit
`4868cf550eacc71031bd6e1a860bfa9f3efc3027`** (2026-05-14; github.com/O-X-E-Y/libdof, Apache-2.0): `README.md`,
`example_dofs/`, and `src/lib.rs`, `src/keyboard.rs`, `src/dofinitions.rs`, `src/magic.rs`, `src/combos.rs` for what
the README leaves open (`CLEAN-ROOM.md`, "dof"). A `.dof` file is JSON; the importer reads it as JSON (no comments).

## 2. Members

| member | home in `.kbl.json` | loss |
|---|---|---|
| `name` | `metadata.name`; `metadata.id` is `und-x-` + its slug (lower case, each run of characters other than `a`–`z` and `0`–`9` one `-`, subtags cut to 8 characters, `und-x-dof` when nothing is left); `metadata.provenance.format` `dof` | — |
| `authors[]` | `metadata.authors[].name`, in order | — |
| `year` | `targets.dof.year` (a year above 9999 is left out) | `dof.memberDropped` for a year above 9999 |
| `description` | `metadata.description` | — |
| `link` | `targets.dof.link` | — |
| `languages` (language name → weight) | `targets.dof.languages` | — |
| `board` (a name, or rows of strings) | `targets.dof.board`, as it is | — |
| `board` (rows of keys, `"x y w h"`) | `targets.dof.boardKeys`, as it is | — |
| `anchor` (`[x, y]`) | `targets.dof.anchor` | — |
| `fingering` (a name) | `targets.dof.fingering` | — |
| `fingering` (cell by cell) | `positions.<p>.finger` (`targets/dof.md` §3) | — |
| `layers` | `hardware.layers` (§3), `positions`, `customModifiers` | §3 |
| `magic` | `transforms.simple`, one group (§4) | `dof.layerKeyDropped` for a magic label that is not a marker id |
| `combos` | none: `.kbl.json` has no keys pressed together | `dof.comboDropped` |
| any other member | none | `dof.memberDropped` |

Writing, each member comes from the home in its row; `metadata.authors[].email` and `.url`, `metadata.id` and the
other metadata are dropped (`general.metadataDropped`, which always lists `id`: a `.dof` file has no id). `name` is always written (`metadata.name`).

## 3. Layers and keys

**Positions.** Each cell of a layer is a position (`targets/dof.md` §2); the thumb cell that types a space is the position `Space` (`targets/dof.md` §2, D330). The import writes `positions` with every
position it binds or that operates a modifier, with the scan code of SPEC Appendix A where the position has one, and
`finger` where the fingering gives one.

**Layers.** Reading:

| dof layer | modifier sets of the `.kbl.json` layer (its `id` is the dof name) |
|---|---|
| `main` | `[]` |
| `shift` | `["shift"]`; without a `shift` layer, the importer writes the implied one (§5) |
| a layer `X` whose key `@X` is in `main` on `AltRight` | `["altR"]` |
| a layer `X` whose key `@X` is in `main` on other positions | `[X]`, and the custom component `X` (`kind` `held`) operated by those positions |
| a layer `Y` whose key `@Y` is in `shift` on a position whose `main` key is `@X` | `["shift"]` and the set of `X` (`["shift", "altR"]`, `["shift", "X"]`), added to the sets above |

A layer name that is not a modifier component name (SPEC §2.5) or is a built-in one, and a layer no key reaches, has
no set: the layer is left out (`dof.layerDropped`). A key `@Y` anywhere else (another layer, or a `shift` position
whose `main` key is not a layer key) is left out (`dof.layerKeyDropped`).

**Keys.** Each cell of each layer:

| key | binding |
|---|---|
| `~` (empty) | none |
| `*` (transparent) | the binding of the same position in `main` (none on `main` itself); on a position that operates a modifier, none |
| a character | that character (Text) |
| a word (several characters, `#…`, `\\@…`, `\\#…` with the first character removed, `\\~`, `\\*`) | that text |
| `spc`/`space`, `tb`/`tab` (or a tab character), `ret`/`enter`/… (or a newline), `bsp`/`backspace`/…, `esc` | `" "`, `"\t"`, `"\r"`, `"\b"` (the backspace action, SPEC §14.3), `"\u001b"` |
| `shft`/`shift`/…, `cps`/`caps`/…, `ctrl`/…, `alt`/…, `meta`/`super`/…, `menu`/`mnu`/`mn`, `fn`, `del` | none on the position of that key (`ShiftLeft`/`ShiftRight`, `CapsLock`, `ControlLeft`/`ControlRight`, `AltLeft`/`AltRight`, `MetaLeft`/`MetaRight`, `ContextMenu`, `Fn`, `Delete`); on any other position none (`dof.specialKeyDropped`) |
| `@X` (layer key) | none: the position operates the layer's component (above) | — |
| `&M` (magic key) | `{"output": [{"marker": "M"}]}` (§4) | — |
| `rpt`/`repeat` | `{"output": [{"marker": "repeat"}]}` (§4) | — |

A binding on a position that operates a modifier is left out (SPEC §19 item 4; `dof.layerKeyDropped`).

Writing, a position's cell in a layer is written from its binding in that layer: a Text of one character as that
character (`~` as `\\~`, `*` as `\\*`), `" "` as `spc`, `"\t"` as `tb`, `"\r"` as `ret`, `"\b"` as `bsp`,
`"\u001b"` as `esc`, a longer Text as a word (with `#` before it when it starts with `#`, `@` or `&`, or is a special
key name), a magic marker as `&M` (`rpt` for the repeat marker); no binding as the special key of its position (the
row above) or `~`. A position that operates the layer's component is `@<name>` in `main` (and in `shift` for a
`["shift", c]` layer), `*` in the others. A binding with variables, other markers, a dead key or CodeUnits is written
as `~` (`dof.outputNotExpressible`, `dof.deadKeyDropped`). Every layer is written with all its rows; the rows are as
long as the longest row of any layer needs.

## 4. Magic and repeat keys

A dof magic key `M` with rules `"leading": "output"` types `output` when the text before it ends with `leading`,
the longest `leading` first, and nothing otherwise. The repeat key types the character before it again. Both become
markers and one group of `transforms.simple`, the **magic group**, the first group:

- for each magic key, in code-point order of the labels, and each of its rules, longest `leading` first (then in
  code-point order): `{ "from": "<leading>\\m{M}", "to": "<leading><output>" }`, then `{ "from": "\\m{M}" }` (no rule
  matched: the marker goes, nothing is typed);
- for the repeat key: `{ "from": "([<characters>])\\m{repeat}", "to": "$1$1" }`, where `<characters>` are the
  single characters the layers bind, then `{ "from": "\\m{repeat}" }`.

In `from` and `to`, every character other than `A`–`Z`, `a`–`z` and `0`–`9` is written as `\u{<hex>}`. A magic
label that is not a marker id (SPEC §2.5) or is `repeat` is left out with its keys (`dof.layerKeyDropped`).

Writing, a group of exactly this form gives the `magic` member and the `&M`/`rpt` keys; every other transform group,
and every transform of the magic group that is not of this form, is not written (`dof.transformNotExpressible`).

## 5. Differences and choices

- **Implied `shift` layer.** A `.dof` file without a `shift` layer has the one libdof's README describes: each
  character of `main` that has a one-character upper case gets it, the US QWERTY pairs give `` ` `` → `~`, `1` → `!`,
  `2` → `@`, `3` → `#`, `4` → `$`, `5` → `%`, `6` → `^`, `7` → `&`, `8` → `*`, `9` → `(`, `0` → `)`, `-` → `_`,
  `=` → `+`, `[` → `{`, `]` → `}`, `\` → `|`, `;` → `:`, `'` → `"`, `,` → `<`, `.` → `>`, `/` → `?`; words, special
  keys and every other key are as in `main` (D327). libdof's code gives `7` → `*` and leaves `8` and gives `<` → `>`:
  a file whose layout depends on that has its own `shift` layer.
- **Named fingerings.** `standard` is read as libdof reads it, the same as `traditional`; the name is kept as written.
- **Layer shapes.** libdof refuses layers whose rows differ in length from `main`; the importer reads each cell where
  it is.
- **Not a dof file.** Input that is not JSON, not an object, has no `layers.main`, or has a layer row that is not a
  string is `dof.malformed` (fatal).
