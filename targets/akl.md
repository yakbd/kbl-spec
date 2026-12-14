# Target `akl`: default rules and pinning (normative)

How a `.kbl.json` file becomes a layout `.jsonc` file of akl.gg (`yakbd convert -to akl`) when `targets.akl` is
silent, and which cells the positions of such a file are (`convert -from akl`). What each member of the `.jsonc`
becomes is in `coverage/akl.md`; the format's facts come from akl.gg's own import and download (`CLEAN-ROOM.md`,
"akl.gg"). The file is written and read as a file: no tool reads or writes akl.gg or akldb.org over a network.

## 0. Principles

1. **The rules are few, fixed and mechanical** (D16): one-line rules, no heuristics, knowingly wrong for many
   layouts. A layout that needs anything else says it in `targets.akl` or in the positions' `finger`.
2. **Every rule can be overridden** by the field named in its row; the field always wins.
3. **Every use of a rule is reported** as `aklDefault.<rule>` (SPEC §17.1) with what it decided in `detail.value`;
   policy `accept` by default.
4. **One layout, one file** (D150).
5. **Reading uses the same table**, so a file written from an import gives the same cells back.

## 1. Rule index

| rule | decides | overridden by | § |
|---|---|---|---|
| `board` | the `board` member `{ "alphaTopRow": 0, "isRowStaggered": true, "mirrorLeftRowStagger": false, "rowOrColumnStagger": [0, 0.25, 0.75], "splitAngle": 0 }` (a row-staggered PC keyboard) | `board` | 3 |
| `cells` | the cell of each bound position: its cell in `targets/akl-default-cell.tsv`, or the thumb cell of `ThumbLeft<n>` / `ThumbRight<n>` (§2); writing, `Space` without a pin goes to the first free `leftThumb` cell; reading, the thumb cell that types a space is the position `Space` (§2) | `keys.<p>` | 2 |
| `finger` | the finger of a position without `finger`: the `finger` column of `targets/akl-default-cell.tsv`; for a cell the table has no position for, `LI` in the left half of its row and `RI` in the right half (§3) | `positions.<p>.finger` (SPEC §6.1) | 3 |

## 2. Position table

`targets/akl-default-cell.tsv`: columns `position`, `cell` (`"<row> <column>"`), `finger`, `source` (SPEC §16,
"Position tables"). Rows are `number`, `top`, `home` and `bottom`, the rows of `layout.fingers` (a file with four
rows starts with `number`; with three, with `top`); columns count from 0 at the left of the row.

The thumb keys (`layout.thumbs`, one string for the left thumb and one for the right) are the cells `leftThumb <n>`
and `rightThumb <n>`, n counted from 0 in the string, and are the positions `ThumbLeft<n+1>` and `ThumbRight<n+1>`
(position ids of this format, not W3C code values, SPEC §6.1).

- **Writing** (rule `cells`): a bound position without a cell (not in the table, not a thumb position, no pin) is
  not written (`akl.positionNotExpressible`), except `Space`: without a pin it takes the first `leftThumb` cell (column 0, 1, …) that
  no other written position has, reported in `aklDefault.cells` (D333); the import reads it back as `Space` (below).
- **Pinning**: `targets.akl.keys.<p>` = `{ "row": "home", "column": 3 }` (rows `number`, `top`, `home`, `bottom`,
  `leftThumb`, `rightThumb`) gives position `p` that cell. Of two positions with the same cell, the one whose id is first in code-point
  order keeps it; the other is not written (`akl.positionNotExpressible`).
- **Reading**: each cell is the position the table (or the thumb rule) gives; a cell the table has none for becomes
  the position `Akl` + the row name with a capital + the column (`AklTop13`), with its pin.
- **Reading a thumb space** (rule `cells`): the first thumb cell, `leftThumb` before `rightThumb` and left to right
  in each, that is `space` or `␣` is the position `Space`, not its thumb id, with the pin `targets.akl.keys.Space` =
  that cell; the import reports it as `aklDefault.cells` (`detail.value` `{ "Space": "<row> <column>" }`). So a layout
  with space on a thumb types space on every target without pins of its own, and the file written back gives the
  same cell. Its `finger` is `LT` on the left thumb and `RT` on the right.

## 3. Board and fingers

The `board` member describes the physical board for akl.gg's analysis; it changes no position. `targets.akl.board`
is written as it is. Without it, rule `board` applies. The `fingermap` member gives one finger digit (`0` = `LP` … `9` =
`RP`, SPEC §6.1) for each cell of `layout.fingers`: the `finger` of the cell's position, or rule `finger` (also for
a `skip` cell, from the table). A cell the table has no position for (a pinned position, `Akl<Row><n>`) and with no
`finger` takes `LI` when its column is less than half the length of its written row, rounded up, and `RI` otherwise
(rule `finger`). Thumb cells have no digit (akl.gg takes `LT` and `RT`).
