# Coverage: akl.gg layout `.jsonc` → `.kbl.json`

Every part of the layout `.jsonc` file that akl.gg downloads and imports (its "mana2 layout file"), with its home in
`.kbl.json` or the loss kind that reports it (format `akl`, SPEC §16.11). Importer and writer: `yakbd convert -from
akl` / `-to akl`; the cells of positions and the fingers follow `targets/akl.md`. Files only: nothing is read from or
written to akl.gg or akldb.org.

## 1. Sources

The format has no published schema. This page follows what akl.gg's own import reads and what its download writes,
as of 2026-12-13 (`CLEAN-ROOM.md`, "akl.gg"). A newer akl.gg that reads more is a change of this page.

The file is JSON with comments: `//` to the end of the line and `/* … */` outside strings, and a comma before `}` or
`]`, are allowed and ignored. Input that is not such a file, or has no `layout.fingers` array of strings, or has a
number of rows other than one to four or six, is `akl.malformed` (fatal).

## 2. Members

| member | home in `.kbl.json` | loss |
|---|---|---|
| `layout.fingers` (rows of keys) | the bindings of the `[]` layer (§3) | §3 |
| `layout.thumbs` (left, right) | the bindings of `ThumbLeft<n>`, `ThumbRight<n>`; the first thumb cell that is `space` or `␣` is `Space` with its pin (`targets/akl.md` §2, D330) | §3 |
| `fingermap` (one digit per cell of `layout.fingers`) | `positions.<p>.finger` | — |
| `board` | `targets.akl.board` (its five members) | `akl.memberDropped` for other members of `board` |
| `magic.rules[]` (`inputs`, `output`) | `transforms.simple`, one group (§4) | `akl.ruleDropped` |
| `magic.magicKeys` | none (akl.gg writes it empty) | `akl.memberDropped` when not empty |
| `layers` (other layers) | none | `akl.layersDropped` when not `null` or empty |
| `combos[]` | none: `.kbl.json` has no keys pressed together | `akl.comboDropped` |
| any other member | none | `akl.memberDropped` |
| the file name | `metadata.name` (without `.jsonc`); `metadata.id` `und-x-` + its slug as for `dof` (`coverage/dof.md` §2, `und-x-akl` when nothing is left); `metadata.provenance.format` `akl` | — |

The file has no name, author or other metadata: writing drops all of `metadata` (`general.metadataDropped`, which
lists `id`, `name` and every other member the file has).

## 3. Keys

**Rows.** With four rows, the first is the number row; with one to three, they are `top`, `home`, `bottom` from the
first; with six, each pair is one row given as its left half then its right half (rows 1+2, 3+4, 5+6 are `top`,
`home`, `bottom`), and the `fingermap` rows pair the same way.

**Tokens.** A row is split at whitespace; a token beginning with `(` or `<` runs to the token ending with `)` or `>`.

| token | binding |
|---|---|
| one character | that character (Text) |
| `space`, `␣` | `" "` |
| `skip` | none (no key) |
| any other token | none (`akl.tokenDropped`) |

The import writes one hardware layer `[]` (`id` `base`) and the implied `shift` layer of `coverage/dof.md` §5 (the
file has no other layer), and `positions` with every bound position, its scan code of SPEC Appendix A where it has
one, and its `finger` (from `fingermap`; `LT` and `RT` for thumb positions).

Writing: the `[]` layer only. A binding of one character is that character, `" "` is `space`; a binding of several
characters, variables, markers, a dead key or CodeUnits is `skip` (`akl.outputNotExpressible`, `akl.deadKeyDropped`).
Of two positions that type the same character (akl.gg refuses such a file), the one whose id is first in code-point
order keeps it and the other is `skip` (`akl.duplicateOutput`). Each row runs to its last bound cell, gaps `skip`;
the number row is written only when a position has a cell in it. The `shift` layer is not written: a file whose
`["shift"]` layer differs from the implied one, and every other layer, reports `akl.layerDropped`.

## 4. Magic rules

A rule `{ "inputs": "<text>", "output": "<text>" }` (or `inputs` an array of such texts) replaces the typed text
`inputs` by `output`: the key in it is an ordinary key of the layout (akl.gg writes the magic key as the character
on its cap, such as `*`). Each becomes `{ "from": "<inputs>", "to": "<output>" }` of one group of
`transforms.simple` (every character other than `A`–`Z`, `a`–`z` and `0`–`9` written as `\u{<hex>}`), in the order
of the file. A rule whose `inputs` or `output` is not a non-empty string is left out (`akl.ruleDropped`).

Writing, every transform whose `from` and `to` are literal text (characters and `\u{…}` escapes, no class, capture,
variable or marker) is a rule; every other transform, and every reorder, is not written
(`akl.transformNotExpressible`).

## 5. Differences and choices

- akl.gg reads only rules whose `inputs` have two characters and whose `output` has at least two; the import keeps
  every rule, so a file it writes back holds them all.
- akl.gg imports only the base layer and drops `layers` and `combos` itself; so does the import.
- akl.gg moves the columns of a layout left by one or two when its right hand (by `fingermap`) starts after column 5;
  the import takes the columns as the file gives them, so the table of `targets/akl.md` places them.
- The `board` member does not move keys: akl.gg places keys by row and column whatever the board, and so do both
  directions here.
