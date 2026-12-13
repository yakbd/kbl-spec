# `targets.akl` reference

> Reference of the `.kbl.json` format, version 0.8, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.16 targets.akl](../SPEC.md#1616-targetsakl)) is the normative text: where the two differ, the specification wins.

The akl.gg layout `.jsonc` build options of a layout. The format's rules: [targets/akl.md](../targets/akl.md); what each member becomes: [coverage/akl.md](../coverage/akl.md).

## Example

[`examples/reference/targets-akl.kbl.json`](../examples/reference/targets-akl.kbl.json) is a complete, valid file; the lines of `targets.akl` are marked. Example for the reference page of targets.akl: a small layout written as a layout .jsonc of the format akl, with fingers, a key on the left thumb, a column-staggered board and a magic rule on the * key.

```json {66-85}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.8/kbl.schema.json",
  "kbl": "0.8",
  "metadata": {
    "id": "und-x-kvist",
    "name": "Kvist (example)",
    "description": "Example for the reference page of targets.akl: a small layout written as a layout .jsonc of the format akl, with fingers, a key on the left thumb, a column-staggered board and a magic rule on the * key."
  },
  "positions": {
    "KeyQ": {
      "scanCode": "10",
      "finger": "LP"
    },
    "KeyW": {
      "scanCode": "11",
      "finger": "LR"
    },
    "KeyA": {
      "scanCode": "1E",
      "finger": "LP"
    },
    "KeyS": {
      "scanCode": "1F",
      "finger": "LR"
    },
    "KeyZ": {
      "scanCode": "2C",
      "finger": "LR"
    },
    "Space": {
      "scanCode": "39",
      "finger": "LT"
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "base",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "k",
          "KeyW": "v",
          "KeyA": "s",
          "KeyS": "t",
          "KeyZ": "*",
          "Space": "e"
        }
      }
    ]
  },
  "transforms": {
    "simple": [
      {
        "transforms": [
          {
            "from": "s\\u{2a}",
            "to": "st"
          }
        ]
      }
    ]
  },
  "targets": {
    "akl": {
      "board": {
        "alphaTopRow": 0,
        "isRowStaggered": false,
        "mirrorLeftRowStagger": false,
        "rowOrColumnStagger": [0.45, 0.15, 0, 0.15, 0.3],
        "splitAngle": 0
      },
      "keys": {
        "Space": {
          "row": "leftThumb",
          "column": 0
        }
      },
      "onLoss": {
        "kinds": {
          "aklDefault.*": "warning"
        }
      }
    }
  }
}
```

## Contents

- [`targets.akl`](#targetsakl)
  - [`targets.akl.board`](#targetsaklboard)
    - [`targets.akl.board.alphaTopRow`](#targetsaklboardalphatoprow)
    - [`targets.akl.board.isRowStaggered`](#targetsaklboardisrowstaggered)
    - [`targets.akl.board.mirrorLeftRowStagger`](#targetsaklboardmirrorleftrowstagger)
    - [`targets.akl.board.rowOrColumnStagger`](#targetsaklboardroworcolumnstagger)
      - [`targets.akl.board.rowOrColumnStagger[]`](#targetsaklboardroworcolumnstagger-each-item)
    - [`targets.akl.board.splitAngle`](#targetsaklboardsplitangle)
  - [`targets.akl.keys`](#targetsaklkeys)
    - [`targets.akl.keys.*`](#targetsaklkeys-each-value)
      - [`targets.akl.keys.*.row`](#targetsaklkeysrow)
      - [`targets.akl.keys.*.column`](#targetsaklkeyscolumn)
  - [`targets.akl.onLoss`](#targetsaklonloss)

## Fields

### `targets.akl`

The akl.gg layout .jsonc (since 0.8): its board and the cell of each position.

- **Type:** object with `board`, `keys`, `onLoss`
- **Required:** no
- **Members:** [`board`](#targetsaklboard), [`keys`](#targetsaklkeys), [`onLoss`](#targetsaklonloss)
- **Since:** 0.8
- **Specification:** [SPEC §16.16 targets.akl](../SPEC.md#1616-targetsakl)

What an akl.gg layout `.jsonc` holds that has no other home in `.kbl.json` (its `board`) and the cell of each position. Every member is optional; the default rules of `targets/akl.md` fill the gaps.

**Examples**

```json
{ "board": { "isRowStaggered": true, "rowOrColumnStagger": [0, 0.25, 0.75] } }
```

```json
{}
```

**Invalid example**

Rejected: fingers are positions.<p>.finger.

```json
{ "fingermap": ["0 1 2 3 3 6 6 7 8 9"] }
```

### `targets.akl.board`

The akl.gg board: stagger and split of the physical board, for analysis; it moves no key (rule board).

- **Type:** object
- **Required:** no
- **Members:** [`alphaTopRow`](#targetsaklboardalphatoprow), [`isRowStaggered`](#targetsaklboardisrowstaggered), [`mirrorLeftRowStagger`](#targetsaklboardmirrorleftrowstagger), [`rowOrColumnStagger`](#targetsaklboardroworcolumnstagger), [`splitAngle`](#targetsaklboardsplitangle)
- **Since:** 0.8
- **Specification:** [SPEC §16.16 targets.akl](../SPEC.md#1616-targetsakl), [targets/akl §3 Board and fingers](../targets/akl.md#3-board-and-fingers)

The `.jsonc` member `board`, its five members kept as the file gives them. It describes the physical board for akl.gg's analysis and moves no key: positions come from rows and columns (`targets/akl.md` §2).

- **Default** (rule `board`, `aklDefault.board`): a row-staggered PC keyboard, `{"alphaTopRow": 0, "isRowStaggered": true, "mirrorLeftRowStagger": false, "rowOrColumnStagger": [0, 0.25, 0.75], "splitAngle": 0}`.

**Examples**

```json
{
  "alphaTopRow": 0,
  "isRowStaggered": true,
  "mirrorLeftRowStagger": false,
  "rowOrColumnStagger": [0, 0.25, 0.75],
  "splitAngle": 0
}
```

```json
{ "isRowStaggered": false }
```

**Invalid example**

Rejected: board has only the five members akl.gg writes.

```json
{ "stagger": 0.25 }
```

### `targets.akl.board.alphaTopRow`

The akl.gg board member alphaTopRow.

- **Type:** number
- **Required:** no

The `.jsonc` `board.alphaTopRow`, kept as it is.

**Example**

```json
0
```

### `targets.akl.board.isRowStaggered`

true: the rows are staggered; false: the columns are.

- **Type:** boolean
- **Required:** no

The `.jsonc` `board.isRowStaggered`: `true` for a row-staggered board, `false` for a column-staggered one.

**Example**

```json
true
```

### `targets.akl.board.mirrorLeftRowStagger`

The akl.gg board member mirrorLeftRowStagger.

- **Type:** boolean
- **Required:** no

The `.jsonc` `board.mirrorLeftRowStagger`, kept as it is.

**Example**

```json
false
```

### `targets.akl.board.rowOrColumnStagger`

The stagger of each row (or column), in key units.

- **Type:** array of number
- **Required:** no
- **Each item:** [`[]`](#targetsaklboardroworcolumnstagger-each-item)

The `.jsonc` `board.rowOrColumnStagger`: the offset of each row (or column) in key units.

**Example**

```json
[0, 0.25, 0.75]
```

### `targets.akl.board.rowOrColumnStagger[]` (each item)

The stagger of one row or column, in key units.

- **Type:** number

**Example**

```json
0.25
```

### `targets.akl.board.splitAngle`

The angle of a split board.

- **Type:** number
- **Required:** no

The `.jsonc` `board.splitAngle`, kept as it is.

**Example**

```json
0
```

### `targets.akl.keys`

Per position: its cell in the akl.gg layout; positions left out take targets/akl-default-cell.tsv (rule cells).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `row`, `column`
- **Required:** no
- **Each value:** [`*`](#targetsaklkeys-each-value)
- **Since:** 0.8
- **Specification:** [SPEC §16.16 targets.akl](../SPEC.md#1616-targetsakl), [targets/akl §2 Position table](../targets/akl.md#2-position-table)

A map from position id to the cell of that position in the `.jsonc` layout. A pin overrides the position table for that position only.

- **Default** (rule `cells`, `aklDefault.cells`): the cell of `targets/akl-default-cell.tsv`, and `leftThumb n` / `rightThumb n` for `ThumbLeft<n+1>` / `ThumbRight<n+1>` (`targets/akl.md` §2).
- Every key of the map must name a position of the file (SPEC §19, rule 1, `general.unresolvedReference`).

**Examples**

```json
{ "Space": { "row": "leftThumb", "column": 0 } }
```

```json
{ "AklTop13": { "row": "top", "column": 13 } }
```

**Invalid example**

Rejected: the row is number, top, home, bottom, leftThumb or rightThumb.

```json
{ "KeyQ": { "row": "upper", "column": 0 } }
```

### `targets.akl.keys.*` (each value)

The cell of one position in the akl.gg layout.

- **Type:** object with `row`, `column`
- **Members:** [`row`](#targetsaklkeysrow), [`column`](#targetsaklkeyscolumn)

### `targets.akl.keys.*.row`

The row of the cell: number, top, home, bottom, leftThumb or rightThumb.

- **Type:** string, one of `"number"`, `"top"`, `"home"`, `"bottom"`, `"leftThumb"`, `"rightThumb"`
- **Required:** yes

The row of the cell: `number`, `top`, `home` or `bottom` (rows of `layout.fingers`), or `leftThumb` / `rightThumb` (the strings of `layout.thumbs`).

**Examples**

```json
"home"
```

```json
"leftThumb"
```

### `targets.akl.keys.*.column`

The column of the cell in its row, from 0 at the left.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes

The column of the cell in its row (for a thumb, its place in the thumb's string), counted from 0.

**Examples**

```json
0
```

```json
3
```

**Invalid example**

Rejected: a cell index is 0 or more.

```json
-1
```

### `targets.akl.onLoss`

Loss policy for akl.gg conversions, consulted before the file's onLoss at each step of SPEC §17.2.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Since:** 0.8
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §16.16 targets.akl](../SPEC.md#1616-targetsakl)

The policies of the entries a akl.gg conversion reports: its own kinds `akl.*` (SPEC §17.3), `aklDefault.<rule>` (the rules of `targets/akl.md` §1, default `accept`) and the `general.*` kinds it reports. For a kind K the first that applies wins: `kinds[K]` here, `kinds[K]` of the file's `onLoss`, the prefix wildcard here then there, `default` here then there, then K's own default (SPEC §17.2).

**Examples**

```json
{ "kinds": { "aklDefault.*": "error" } }
```

```json
{ "kinds": { "akl.outputNotExpressible": "error" } }
```
