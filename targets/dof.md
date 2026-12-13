# Target `dof`: default rules and pinning (normative)

How a `.kbl.json` file becomes a `.dof` file (the JSON layout file of libdof; `yakbd convert -to dof`) when
`targets.dof` is silent, and which cells the positions of a `.dof` file are (`convert -from dof`). What each member of
a `.dof` becomes is in `coverage/dof.md`; the format's facts come from libdof (`CLEAN-ROOM.md`, "dof"). A `.dof`
file is written and read as a file: no tool reads or writes it over a network.

## 0. Principles

1. **The rules are few, fixed and mechanical** (D16): one-line rules, no heuristics, knowingly wrong for many
   layouts. A layout that needs anything else says it in `targets.dof` or in the positions' `finger`.
2. **Every rule can be overridden** by the field named in its row; the field always wins.
3. **Every use of a rule is reported** as `dofDefault.<rule>` (SPEC §17.1) with what it decided in `detail.value`;
   policy `accept` by default, `"dofDefault.*": "error"` makes a file fully explicit.
4. **One layout, one file** (D150): a `.dof` file holds one layout.
5. **Reading uses the same tables.** An import places each cell of the `.dof` on the position the table of §2 gives
   it, so a file written from the import gives the same cells back.

## 1. Rule index

| rule | decides | overridden by | § |
|---|---|---|---|
| `board` | the board `ansi` | `board` or `boardKeys` | 2 |
| `cells` | the cell of each bound position: its cell in the position table of the board (§2) minus the anchor | `keys.<p>` | 2 |
| `finger` | the finger of a position without `finger`, in a file that writes its fingering cell by cell (§3): the `finger` column of the board's position table, `LT` for `ThumbLeft<n>`, `RT` for `ThumbRight<n>` | `positions.<p>.finger` (SPEC §6.1), or `fingering` (a named fingering) | 3 |
| `layerNames` | the name of a layer other than `main` and `shift` whose `id` is not a valid name: the component of its modifier set (§4), with `-shift` added for a set that also holds `shift` | `hardware.layers[].id` | 4 |

## 2. Position tables

A `.dof` layer is a grid: rows of cells, each row a string of whitespace-separated keys. The grid sits on a board at
the **anchor**: layer cell (row, column) is board cell (row + anchor row, column + anchor column). The anchor is
`targets.dof.anchor` (written as the `.dof` member `anchor`, `[column, row]` as libdof gives it); without it, the
board's own: `[1, 1]` for `ansi` and `iso`, `[0, 0]` for every other board.

Each board has a position table: tab-separated, columns `position`, `cell` (`"<row> <column>"` of the board), `finger`
and `source` (SPEC §16, "Position tables").

| board (`targets.dof.board`) | table |
|---|---|
| `ansi` | `targets/dof-ansi-cell.tsv` |
| `iso` | `targets/dof-iso-cell.tsv` |
| `ortho`, `colstag`, any other name, a relative board (`board` an array), a board key by key (`boardKeys`) | `targets/dof-ortho-cell.tsv` |

- **Writing** (rule `cells`): a bound position's layer cell is its table cell minus the anchor; a cell outside the
  grid (a negative row or column) is not written (`dof.positionNotExpressible`). A position the table does not list
  and that has no pin is not written either (`dof.positionNotExpressible`).
- **Pinning**: `targets.dof.keys.<p>` = `{ "row": r, "column": c }` gives position `p` the layer cell (r, c), whatever
  the table says. Of two positions with the same cell, the one whose id is first in code-point order keeps it; the other is not written (`dof.positionNotExpressible`).
- **Reading**: the cell (r, c) of a layer is the position whose table cell is (r + anchor row, c + anchor column). A
  cell the table has no position for becomes the position `DofR<r>C<c>` (layer row and column), with the pin
  `targets.dof.keys.DofR<r>C<c>` = `{ "row": r, "column": c }`.
- `ThumbLeft1` to `ThumbLeft3` and `ThumbRight1` to `ThumbRight3` (row 3 of the ortho table) are position ids of this
  format, not W3C code values (SPEC §6.1); a Windows, macOS or XKB build gives them no key unless the file pins one.

## 3. Fingering

A `.dof` file gives its fingering by name (`"fingering": "angle"`) or cell by cell (a grid of the shape of the layers,
each cell a finger `LP` … `RP` or `0` … `9`).

- **Writing**: `targets.dof.fingering` is written as the named fingering. Without it, a file in which any position
  has `finger`, or whose board is not one of `ansi`, `iso`, `ortho` and `colstag` (libdof names fingerings only for
  those), gets the fingering cell by cell: each cell the finger of its position, or of rule `finger`; any other file
  gets no `fingering` member (libdof then uses `traditional`).
- **Reading**: a named fingering goes to `targets.dof.fingering` and gives no position a `finger` (the name is
  libdof's, not this format's); a conversion to another format, such as `akl`, then uses its own rule `finger` and
  reports it. A fingering given cell by cell goes to the `finger` of each position (a cell of the grid with no key
  gives no finger).

## 4. Layers

A hardware layer with the modifier set `[]` is the dof layer `main`; with `["shift"]`, the layer `shift`. A layer
whose set is one component `c` (a custom component of `customModifiers`, or `altR`) is a dof layer reached by holding
the positions that operate `c` (`AltRight` for `altR`): `@<name>` on those positions in `main`; one whose set is
`shift` and such a `c` is reached by `@<name>` on those positions in `shift`. A layer's dof name is its `id` when the
`id` is a valid name (not `main` or `shift`, no whitespace), else the rule `layerNames`. Every other modifier set
(Control, Alt other than `altR`, Caps Lock, two custom components, …) has no dof layer (`dof.layerNotExpressible`).
How an import maps layers back is in `coverage/dof.md` §3.
