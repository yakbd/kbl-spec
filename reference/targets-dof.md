# `targets.dof` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof)) is the normative text: where the two differ, the specification wins.

The `.dof` layout file build options of a layout. The format's rules: [targets/dof.md](../targets/dof.md); what each member becomes: [coverage/dof.md](../coverage/dof.md).

## Example

[`examples/reference/targets-dof.kbl.json`](../examples/reference/targets-dof.kbl.json) is a complete, valid file; the lines of `targets.dof` are marked. Example for the reference page of targets.dof: a small layout written as a .dof file on an ANSI board with the angle fingering, one key pinned to a cell of its own, and a magic key.

```json {89-112}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "und-x-kvist",
    "name": "Kvist (example)",
    "description": "Example for the reference page of targets.dof: a small layout written as a .dof file on an ANSI board with the angle fingering, one key pinned to a cell of its own, and a magic key.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyQ": {
      "scanCode": "10"
    },
    "KeyW": {
      "scanCode": "11"
    },
    "KeyA": {
      "scanCode": "1E"
    },
    "KeyS": {
      "scanCode": "1F"
    },
    "Quote": {
      "scanCode": "28"
    },
    "Space": {
      "scanCode": "39"
    }
  },
  "hardware": {
    "layers": [
      {
        "id": "main",
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "k",
          "KeyW": "v",
          "KeyA": "s",
          "KeyS": "t",
          "Quote": {
            "output": [
              {
                "marker": "mgc"
              }
            ]
          },
          "Space": " "
        }
      },
      {
        "id": "shift",
        "modifiers": [
          [
            "shift"
          ]
        ],
        "bindings": {
          "KeyQ": "K",
          "KeyW": "V",
          "KeyA": "S",
          "KeyS": "T",
          "Space": " "
        }
      }
    ]
  },
  "transforms": {
    "simple": [
      {
        "transforms": [
          {
            "from": "s\\m{mgc}",
            "to": "st"
          },
          {
            "from": "\\m{mgc}"
          }
        ]
      }
    ]
  },
  "targets": {
    "dof": {
      "board": "ansi",
      "anchor": [
        1,
        1
      ],
      "fingering": "angle",
      "languages": {
        "english": 100
      },
      "keys": {
        "Quote": {
          "row": 1,
          "column": 10
        }
      },
      "onLoss": {
        "kinds": {
          "dof.transformNotExpressible": "error"
        }
      },
      "year": 2026,
      "link": "https://yakbd.github.io/"
    }
  }
}
```

## Contents

- [`targets.dof`](#targetsdof)
  - [`targets.dof.board`](#targetsdofboard)
    - [`targets.dof.board[]`](#targetsdofboard-each-item)
  - [`targets.dof.boardKeys`](#targetsdofboardkeys)
    - [`targets.dof.boardKeys[]`](#targetsdofboardkeys-each-item)
      - [`targets.dof.boardKeys[][]`](#targetsdofboardkeys-each-item-of-each-item)
  - [`targets.dof.anchor`](#targetsdofanchor)
  - [`targets.dof.fingering`](#targetsdoffingering)
  - [`targets.dof.languages`](#targetsdoflanguages)
    - [`targets.dof.languages.*`](#targetsdoflanguages-each-value)
  - [`targets.dof.keys`](#targetsdofkeys)
    - [`targets.dof.keys.*`](#targetsdofkeys-each-value)
      - [`targets.dof.keys.*.row`](#targetsdofkeysrow)
      - [`targets.dof.keys.*.column`](#targetsdofkeyscolumn)
  - [`targets.dof.year`](#targetsdofyear)
  - [`targets.dof.link`](#targetsdoflink)
  - [`targets.dof.onLoss`](#targetsdofonloss)

## Fields

### `targets.dof`

The dof layout file: board, anchor, named fingering, languages and the cell of each position.

- **Type:** object
- **Rules:** never `board` and `boardKeys` together
- **Required:** no
- **Members:** [`board`](#targetsdofboard), [`boardKeys`](#targetsdofboardkeys), [`anchor`](#targetsdofanchor), [`fingering`](#targetsdoffingering), [`languages`](#targetsdoflanguages), [`keys`](#targetsdofkeys), [`year`](#targetsdofyear), [`link`](#targetsdoflink), [`onLoss`](#targetsdofonloss)
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof)

What a `.dof` file holds that has no other home in `.kbl.json` (the board, the anchor, a named fingering, the languages) and the cell of each position. Every member is optional. The default rules of `targets/dof.md` fill the gaps, and an import fills the members from the file it reads.

**Examples**

```json
{ "board": "ansi" }
```

```json
{ "board": "colstag", "fingering": "traditional", "languages": { "english": 100 } }
```

**Invalid examples**

Rejected: the member is link, as in a .dof file.

```json
{ "url": "https://example.com" }
```

Rejected: board and boardKeys exclude each other.

```json
{ "board": "ansi", "boardKeys": [["0 0"]] }
```

### `targets.dof.board`

The .dof board when it is a name (ansi, iso, ortho, colstag, …) or a relative board, one string per row (rule board).

- **Type:** string or array of string
- **Required:** no
- **One of:**
  - string; at least 1 character — A named board: ansi, iso, ortho, colstag or another name.
  - array of string; at least 1 item — A relative board: one string per row.
- **Each item:** [`[]`](#targetsdofboard-each-item)
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof), [targets/dof §2 Position tables](../targets/dof.md#2-position-tables)

The `.dof` member `board` when the file gives a named board (`ansi`, `iso`, `ortho`, `colstag`, or another name) or a relative board (one string per row, `"k 2k 1.5k"`: keys of width 1 or the given width, a bare number a gap). A board given key by key is `boardKeys`.

- **Default** (rule `board`, `dofDefault.board`): `ansi`, when neither `board` nor `boardKeys` is given.
- It chooses the position table (`targets/dof.md` §2): `ansi` and `iso` their own, every other board the ortho table.
- Not together with `boardKeys`.

**Examples**

```json
"ansi"
```

```json
"colstag"
```

```json
["k k k k k  k k k k k", "k k k k k  k k k k k"]
```

*as array of string:*

```json
["k k k k k  k k k k k"]
```

**Invalid examples**

Rejected: a board name is not empty.

```json
""
```

Rejected: a board given key by key is boardKeys.

```json
[["0 0"]]
```

### `targets.dof.board[]` (each item)

One row of a relative board: keys k or <width>k and gaps <width>.

- **Type:** string

**Example**

```json
"k k k 2k"
```

### `targets.dof.boardKeys`

The .dof board when it is given key by key: rows of keys, each "x y" with an optional width and height.

- **Type:** array of array of string
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#targetsdofboardkeys-each-item)
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof), [targets/dof §2 Position tables](../targets/dof.md#2-position-tables)

The `.dof` member `board` when the file gives the board key by key: rows of keys, each `"x y"` with an optional width and height (`"1.25 0 1.5 1"`). It is kept as the file gives it and written back as `board`.

- The positions use the ortho table (`targets/dof.md` §2).
- Not together with `board`.

**Example**

```json
[["0 0", "1 0", "2 0"], ["0 1", "1 1", "2 1"]]
```

**Invalid example**

Rejected: a relative board is board.

```json
["k k k"]
```

### `targets.dof.boardKeys[]` (each item)

One row of the board: its keys.

- **Type:** array of string
- **Each item:** [`[]`](#targetsdofboardkeys-each-item-of-each-item)

**Example**

```json
["0 0", "1 0"]
```

### `targets.dof.boardKeys[][]` (each item of each item)

One key of the board: x y, optionally width and height.

- **Type:** string

**Examples**

```json
"0 0"
```

```json
"1.25 0 1.5 1"
```

### `targets.dof.anchor`

The .dof anchor [x, y]: the board column and row of the layers' top left cell. Default: the board's own.

- **Type:** array
- **Rules:** at least 2 items; at most 2 items
- **Required:** no
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof), [targets/dof §2 Position tables](../targets/dof.md#2-position-tables)

The `.dof` member `anchor`, `[x, y]`: the column and row of the board where the top left cell of the layers sits. Without it, the anchor is the board's own: `[1, 1]` for `ansi` and `iso`, `[0, 0]` for the others (`targets/dof.md` §2).

**Examples**

```json
[1, 1]
```

```json
[0, 0]
```

**Invalid example**

Rejected: an anchor is two integers.

```json
[1]
```

### `targets.dof.fingering`

A named fingering (traditional, standard, angle, …), written in place of the positions' fingers.

- **Type:** string
- **Rules:** at least 1 character
- **Required:** no
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof), [targets/dof §3 Fingering](../targets/dof.md#3-fingering)

A named fingering of the `.dof` format (`traditional`, `standard`, `angle`, or another name), written as the `.dof` `fingering` in place of a fingering cell by cell. An import keeps the name here. Without a named fingering, the fingers come from `positions.<p>.finger` (`targets/dof.md` §3).

**Examples**

```json
"angle"
```

```json
"traditional"
```

**Invalid example**

Rejected: a fingering name is not empty.

```json
""
```

### `targets.dof.languages`

The .dof languages: language names and their weights.

- **Type:** map from string to integer
- **Required:** no
- **Each value:** [`*`](#targetsdoflanguages-each-value)
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof), [coverage/dof §2 Members](../coverage/dof.md#2-members)

The `.dof` member `languages`: the languages the layout is made for, each with a weight (`{"english": 70, "german": 30}`). It is kept as the file gives it, and no build reads it.

**Examples**

```json
{ "english": 100 }
```

```json
{ "english": 70, "german": 30 }
```

**Invalid example**

Rejected: a weight is an integer.

```json
{ "english": "100" }
```

**Names of the map**

```json
"english"
```

### `targets.dof.languages.*` (each value)

The weight of the language.

- **Type:** integer
- **Rules:** from 0 to 4294967295

**Example**

```json
100
```

### `targets.dof.keys`

Per position: its cell in the .dof layers. Positions left out take the board's position table (rule cells).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object with `row`, `column`
- **Required:** no
- **Each value:** [`*`](#targetsdofkeys-each-value)
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof), [targets/dof §2 Position tables](../targets/dof.md#2-position-tables)

A map from position id to the cell of that position in the layers of the `.dof` file (row and column, after the anchor). A pin overrides the position table for that position only.

- **Default** (rule `cells`, `dofDefault.cells`): the cell of the board's position table minus the anchor (`targets/dof.md` §2).
- An import writes a pin for every cell it gives a position of its own (`DofR<r>C<c>`).
- Every key of the map must name a position of the file (SPEC §19, rule 1, `general.unresolvedReference`).

**Examples**

```json
{ "ThumbLeft2": { "row": 3, "column": 2 } }
```

```json
{ "DofR0C11": { "row": 0, "column": 11 } }
```

**Invalid example**

Rejected: a cell is an object with row and column.

```json
{ "KeyQ": [0, 0] }
```

### `targets.dof.keys.*` (each value)

The cell of one position in the .dof layers.

- **Type:** object with `row`, `column`
- **Members:** [`row`](#targetsdofkeysrow), [`column`](#targetsdofkeyscolumn)

### `targets.dof.keys.*.row`

The row of the cell in the .dof layers, from 0 at the top.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes

The row of the cell in the layers of the `.dof` file, counted from 0 at the top.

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

### `targets.dof.keys.*.column`

The column of the cell in its row, from 0 at the left.

- **Type:** integer
- **Rules:** from 0 to 255
- **Required:** yes

The column of the cell in its row of the `.dof` layers, counted from 0 at the left.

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

### `targets.dof.year`

The .dof year: the year the layout was made, 0 to 9999.

- **Type:** integer
- **Rules:** from 0 to 9999
- **Required:** no
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof), [coverage/dof §2 Members](../coverage/dof.md#2-members)

The `year` of the `.dof` file, the year the layout was made. No default: without it the file has no `year`. An import keeps it here (a year above 9999 is left out, `dof.memberDropped`).

**Examples**

```json
1936
```

```json
2024
```

**Invalid example**

Rejected: the year is an integer.

```json
"2024"
```

### `targets.dof.link`

The .dof link: a web page about the layout.

- **Type:** string
- **Rules:** at least 1 character
- **Required:** no
- **Specification:** [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof), [coverage/dof §2 Members](../coverage/dof.md#2-members)

The `link` of the `.dof` file, a web page with more about the layout. No default: without it the file has no `link`.

**Example**

```json
"https://example.com/layouts/sample"
```

**Invalid example**

Rejected: a link is not empty.

```json
""
```

### `targets.dof.onLoss`

Loss policy for dof conversions, consulted before the file's onLoss at each step of SPEC §17.2.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §16.15 targets.dof](../SPEC.md#1615-targetsdof)

The policies of the entries a dof conversion reports: its own kinds `dof.*` (SPEC §17.3), `dofDefault.<rule>` (the rules of `targets/dof.md` §1, default `accept`) and the `general.*` kinds it reports. For a kind K the first that applies wins: `kinds[K]` here, `kinds[K]` of the file's `onLoss`, the prefix wildcard here then there, `default` here then there, then K's own default (SPEC §17.2).

**Examples**

```json
{ "kinds": { "dofDefault.*": "error" } }
```

```json
{ "kinds": { "dof.outputNotExpressible": "error" } }
```
