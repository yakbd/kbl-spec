# `hostLayout`, `targets.qmk`, `targets.via` and `targets.vial` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §16.12 hostLayout](../SPEC.md#1612-hostlayout), [SPEC §16.13 targets.qmk](../SPEC.md#1613-targetsqmk), [SPEC §16.17 targets.via](../SPEC.md#1617-targetsvia), [SPEC §16.18 targets.vial](../SPEC.md#1618-targetsvial)) is the normative text: where the two differ, the specification wins.

The host table, the QMK keymap.json output with its board, and the VIA and Vial outputs, which read that board. The rules: [targets/qmk.md](../targets/qmk.md).

## Example

[`examples/reference/targets-qmk.kbl.json`](../examples/reference/targets-qmk.kbl.json) is a complete, valid file; the lines of `hostLayout` and `targets.qmk` and `targets.via` and `targets.vial` are marked. Reference example for hostLayout, targets.qmk, targets.via and targets.vial: a board of four keys, one layer for AltGr, every member of targets.qmk, targets.via and targets.vial given.

```json {46-65,67-121,122-126,127-130}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-kblqmk",
    "name": "Three keys and AltGr for QMK (example)",
    "version": "1.0.0",
    "license": "MIT-0",
    "description": "Reference example for hostLayout, targets.qmk, targets.via and targets.vial: a board of four keys, one layer for AltGr, every member of targets.qmk, targets.via and targets.vial given.",
    "authors": [
      {
        "name": "The YAKBD contributors"
      }
    ]
  },
  "positions": {
    "KeyQ": {},
    "KeyW": {},
    "KeyE": {},
    "AltRight": {}
  },
  "hardware": {
    "layers": [
      {
        "modifiers": [
          []
        ],
        "bindings": {
          "KeyQ": "q",
          "KeyW": "w",
          "KeyE": "e"
        }
      },
      {
        "modifiers": [
          [
            "altR"
          ]
        ],
        "bindings": {
          "KeyE": "€"
        }
      }
    ]
  },
  "hostLayout": {
    "name": "US International",
    "characters": {
      "q": {
        "position": "KeyQ"
      },
      "w": {
        "position": "KeyW"
      },
      "e": {
        "position": "KeyE"
      },
      "€": {
        "position": "Digit5",
        "modifiers": [
          "altR"
        ]
      }
    }
  },
  "targets": {
    "qmk": {
      "keyboard": "example/four_keys",
      "layout": "LAYOUT",
      "keymap": "yakbd",
      "keys": [
        {
          "position": "KeyQ",
          "matrix": [
            0,
            0
          ]
        },
        {
          "position": "KeyW",
          "matrix": [
            0,
            1
          ]
        },
        {
          "position": "KeyE",
          "matrix": [
            0,
            2
          ]
        },
        {
          "position": "AltRight",
          "matrix": [
            0,
            3
          ]
        }
      ],
      "matrix": {
        "rows": 1,
        "cols": 4
      },
      "layers": [
        {
          "modifiers": [
            "altR"
          ],
          "keys": [
            "AltRight"
          ]
        }
      ],
      "layerCount": 4,
      "onLoss": {
        "kinds": {
          "qmkDefault.*": "error"
        }
      }
    },
    "via": {
      "name": "Four keys",
      "vendorId": "0xFEED",
      "productId": "0x0004"
    },
    "vial": {
      "uid": "12345678901234567890",
      "layoutOptions": 0
    }
  }
}
```

## Contents

- [`hostLayout`](#hostlayout)
  - [`hostLayout.name`](#hostlayoutname)
  - [`hostLayout.characters`](#hostlayoutcharacters)
    - [`hostLayout.characters.*`](#hostlayoutcharacters-each-value)
      - [`hostLayout.characters.*.position`](#hostlayoutcharactersposition)
      - [`hostLayout.characters.*.modifiers`](#hostlayoutcharactersmodifiers)
- [`targets.qmk`](#targetsqmk)
  - [`targets.qmk.keyboard`](#targetsqmkkeyboard)
  - [`targets.qmk.layout`](#targetsqmklayout)
  - [`targets.qmk.keymap`](#targetsqmkkeymap)
  - [`targets.qmk.keys`](#targetsqmkkeys)
    - [`targets.qmk.keys[]`](#targetsqmkkeys-each-item)
      - [`targets.qmk.keys[].position`](#targetsqmkkeysposition)
      - [`targets.qmk.keys[].matrix`](#targetsqmkkeysmatrix)
      - [`targets.qmk.keys[].keycode`](#targetsqmkkeyskeycode)
  - [`targets.qmk.matrix`](#targetsqmkmatrix)
    - [`targets.qmk.matrix.rows`](#targetsqmkmatrixrows)
    - [`targets.qmk.matrix.cols`](#targetsqmkmatrixcols)
  - [`targets.qmk.layers`](#targetsqmklayers)
  - [`targets.qmk.layerCount`](#targetsqmklayercount)
  - [`targets.qmk.onLoss`](#targetsqmkonloss)
- [`targets.via`](#targetsvia)
  - [`targets.via.name`](#targetsvianame)
  - [`targets.via.vendorId`](#targetsviavendorid)
  - [`targets.via.productId`](#targetsviaproductid)
  - [`targets.via.onLoss`](#targetsviaonloss)
- [`targets.vial`](#targetsvial)
  - [`targets.vial.uid`](#targetsvialuid)
  - [`targets.vial.layoutOptions`](#targetsviallayoutoptions)
  - [`targets.vial.onLoss`](#targetsvialonloss)

## Fields

### `hostLayout`

The host table (SPEC §16.12): per character, the key press that types it under a named host keyboard layout.

- **Type:** object with `name`, `characters`
- **Required:** no
- **Members:** [`name`](#hostlayoutname), [`characters`](#hostlayoutcharacters)
- **Specification:** [SPEC §16.12 hostLayout](../SPEC.md#1612-hostlayout)

The host table: per character, the host key and modifiers that type it under a named host layout. It is shared data, not an output: the `qmk`, `via`, `vial` and `kanata` outputs read it (SPEC §16.12, D323).

**Examples**

```json
{
  "name": "US",
  "characters": { "a": { "position": "KeyA" }, "A": { "position": "KeyA", "modifiers": ["shift"] } }
}
```

```json
{
  "name": "US",
  "characters": {
    "1": { "position": "Digit1" },
    "a": { "position": "KeyA" },
    "A": { "position": "KeyA", "modifiers": ["shift"] },
    "!": { "position": "Digit1", "modifiers": ["shift"] }
  }
}
```

**Invalid example**

Rejected: a host layout needs characters.

```json
{ "name": "US" }
```

### `hostLayout.name`

The name of the host keyboard layout the table types under, 1 to 128 characters without control characters; informative.

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]{1,128}$`
- **Required:** no
- **Specification:** [SPEC §16.12 hostLayout](../SPEC.md#1612-hostlayout)

The name of the keyboard layout the host must have selected, as its source names it (`US`, `Danish`, `German (Switzerland)`). Informative: no build reads it; the Kanata output names it in its first comment line. No default: without it no name is written.

**Examples**

```json
"US"
```

```json
"Danish"
```

```json
"German (Switzerland)"
```

**Invalid examples**

Rejected: a host layout name has at least one character.

```json
""
```

Rejected: a host layout name has no control character.

```json
"US\nIntl"
```

### `hostLayout.characters`

Per character: the host key press that types it under the host layout.

- **Type:** map from string to object with `position`, `modifiers`
- **Rules:** names match `^[\s\S]$`
- **Required:** yes
- **Each value:** [`*`](#hostlayoutcharacters-each-value)
- **Specification:** [SPEC §16.12 hostLayout](../SPEC.md#1612-hostlayout)

A map from one character (one Unicode scalar value, control characters included) to the key press that types it on the host. A build looks every character a binding types up here (SPEC §16.13, §16.14). A character without an entry is not typable (`qmk.characterNotTypable`, `kanata.characterNotTypable`).

- One press per character: a character the host types only with a dead key or several keys has no entry.
- Control characters type with the keys that send them: `\r` with `Enter`, `\t` with `Tab`, `\b` (the backspace action) with `Backspace`, `\u001b` with `Escape`.
- Several characters may name one press: the table is read from character to press only.

**Examples**

```json
{
  "a": { "position": "KeyA" },
  "A": { "position": "KeyA", "modifiers": ["shift"] },
  "€": { "position": "Digit5", "modifiers": ["altR"] }
}
```

```json
{ "\r": { "position": "Enter" }, " ": { "position": "Space" } }
```

**Invalid examples**

Rejected: a key of characters is one character.

```json
{ "ab": { "position": "KeyA" } }
```

Rejected: each character maps to a host stroke object.

```json
{ "a": "KeyA" }
```

**Names of the map**

```json
"a"
```

```json
"€"
```

```json
"\r"
```

### `hostLayout.characters.*` (each value)

One key press of the host keyboard layout: the host key and the modifiers held with it (SPEC §16.12).

- **Type:** object with `position`, `modifiers`
- **Members:** [`position`](#hostlayoutcharactersposition), [`modifiers`](#hostlayoutcharactersmodifiers)
- **Specification:** [SPEC §16.12 hostLayout](../SPEC.md#1612-hostlayout)

One key press on the host: the host key `position` and the `modifiers` held with it. The character it types is the key of `hostLayout.characters` that holds it.

**Examples**

```json
{ "position": "KeyA" }
```

```json
{ "position": "KeyE", "modifiers": ["altR"] }
```

```json
{ "position": "Digit2", "modifiers": ["shift"] }
```

**Invalid examples**

Rejected: a host stroke needs position.

```json
{ "modifiers": ["shift"] }
```

Rejected: alt and altR exclude each other.

```json
{ "position": "KeyA", "modifiers": ["alt", "altR"] }
```

### `hostLayout.characters.*.position`

The host key, by its W3C code value (as a position name). It is a key of the host, not a position of this file.

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]{0,63}$`
- **Required:** yes
- **Specification:** [SPEC §16.12 hostLayout](../SPEC.md#1612-hostlayout)

The key of the host keyboard that types the character, named as positions are named (SPEC §6.1): the W3C `KeyboardEvent.code` value of the key (`KeyA`, `Digit5`, `IntlBackslash`). It names a key of the host's layout, not a position of this file, so it needs no entry in `positions` (SPEC §19 item 1 does not apply).

- A build sends the key of the target's position table for this name (`targets/qmk-default-keycode.tsv`, `targets/kanata-default-keyname.tsv`). A name without a row there makes the character not typable (`qmk.characterNotTypable`, `kanata.characterNotTypable`).

**Examples**

```json
"KeyA"
```

```json
"Digit5"
```

```json
"IntlBackslash"
```

**Invalid examples**

Rejected: a host key name starts with a letter.

```json
"1Key"
```

Rejected: a host key name has letters, digits and _ only.

```json
"Key A"
```

### `hostLayout.characters.*.modifiers`

The host modifiers held with the key: shift, ctrl, alt, altR (right Alt, AltGr) and gui, each once; not alt with altR. Default: none.

- **Type:** array of string, one of `"shift"`, `"ctrl"`, `"alt"`, `"altR"`, `"gui"`
- **Rules:** no item twice
- **Required:** no
- **Items:** string, one of `"shift"`, `"ctrl"`, `"alt"`, `"altR"`, `"gui"` — A host modifier: shift, ctrl, alt, altR (AltGr) or gui.
- **Specification:** [SPEC §16.12 hostLayout](../SPEC.md#1612-hostlayout)

The modifiers the host must see held while the key is pressed. **Default**: none.

- `shift`: Shift; `ctrl`: Control; `alt`: left Alt (Option on macOS); `altR`: right Alt, which is AltGr where the host layout has one; `gui`: the Windows, Command or Super key.
- Each at most once. `alt` and `altR` exclude each other.

**Examples**

```json
["shift"]
```

```json
["altR"]
```

```json
["shift", "altR"]
```

**Invalid examples**

Rejected: a modifier appears once.

```json
["shift", "shift"]
```

Rejected: alt and altR exclude each other.

```json
["alt", "altR"]
```

Rejected: AltGr is altR.

```json
["altGr"]
```

### `targets.qmk`

Programmable keyboards (SPEC §16.13, targets/qmk.md): the QMK keymap.json output, and the board and layers the VIA and Vial outputs also read. Characters come from hostLayout.

- **Type:** object
- **Required:** no
- **Members:** [`keyboard`](#targetsqmkkeyboard), [`layout`](#targetsqmklayout), [`keymap`](#targetsqmkkeymap), [`keys`](#targetsqmkkeys), [`matrix`](#targetsqmkmatrix), [`layers`](#targetsqmklayers), [`layerCount`](#targetsqmklayercount), [`onLoss`](#targetsqmkonloss)
- **Specification:** [SPEC §16.13 targets.qmk](../SPEC.md#1613-targetsqmk), [targets/qmk §1 Rule index](../targets/qmk.md#1-rule-index)

Programmable keyboards: a QMK `keymap.json` for one board, whose board and layers the VIA and Vial outputs also read. Every member but the board overrides one default rule of `targets/qmk.md`. Each default used is reported as `qmkDefault.<rule>`.

**Examples**

```json
{
  "keyboard": "planck/rev6",
  "layout": "LAYOUT_ortho_4x12",
  "keys": [{ "position": "KeyQ" }, { "position": "KeyW" }]
}
```

```json
{
  "keyboard": "planck/rev6",
  "layout": "LAYOUT_ortho_4x12",
  "keys": [{ "position": "KeyQ", "matrix": [0, 0] }, { "position": "KeyW", "matrix": [0, 1] }],
  "layers": [{ "modifiers": ["altR"], "keys": ["AltRight"] }]
}
```

### `targets.qmk.keyboard`

The QMK keyboard name, as qmk_firmware's keyboards/ folder names it (keymap.json keyboard).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9_][A-Za-z0-9_./+-]{0,249}$`
- **Required:** no
- **Specification:** [SPEC §16.13 targets.qmk](../SPEC.md#1613-targetsqmk), [targets/qmk §3 The board](../targets/qmk.md#3-the-board), [coverage/qmk §2 keymap.json](../coverage/qmk.md#2-keymapjson)

The keyboard's name in QMK, its folder under `keyboards/` of `qmk_firmware` (`planck/rev6`, `crkbd/rev1`), written as `keyboard` of `keymap.json`.

- No default: a `keymap.json` build without it is `qmk.boardMissing` (fatal). A tool fills it from the board's `info.json` or `keyboard.json`.
- 1 to 250 characters: ASCII letters, digits, `_`, `.`, `/`, `+` and `-`.

**Examples**

```json
"planck/rev6"
```

```json
"crkbd/rev1"
```

**Invalid examples**

Rejected: a QMK keyboard name has no spaces.

```json
"planck rev6"
```

Rejected: a QMK keyboard name has at least one character.

```json
""
```

### `targets.qmk.layout`

The board's layout macro (LAYOUT or LAYOUT_<name>) whose key list keys follows (keymap.json layout).

- **Type:** string
- **Rules:** matches `^LAYOUT(_[0-9A-Za-z_]{1,240})?$`
- **Required:** no
- **Specification:** [SPEC §16.13 targets.qmk](../SPEC.md#1613-targetsqmk), [targets/qmk §3 The board](../targets/qmk.md#3-the-board), [coverage/qmk §2 keymap.json](../coverage/qmk.md#2-keymapjson)

The layout macro of the board that `keys` follows, written as `layout` of `keymap.json`: `LAYOUT` or `LAYOUT_` and a name, one of the `layouts` of the board's `info.json`.

- No default: a `keymap.json` build without it is `qmk.boardMissing` (fatal).

**Examples**

```json
"LAYOUT_ortho_4x12"
```

```json
"LAYOUT_60_ansi"
```

```json
"LAYOUT"
```

**Invalid example**

Rejected: a layout macro starts with LAYOUT.

```json
"layout_60_ansi"
```

### `targets.qmk.keymap`

The keymap name written as keymap.json keymap (rule keymap: yakbd).

- **Type:** string
- **Rules:** matches `^[A-Za-z0-9_-]{1,64}$`
- **Required:** no
- **Specification:** [SPEC §16.13 targets.qmk](../SPEC.md#1613-targetsqmk), [targets/qmk §1 Rule index](../targets/qmk.md#1-rule-index), [coverage/qmk §2 keymap.json](../coverage/qmk.md#2-keymapjson)

The keymap's name, written as `keymap` of `keymap.json`. QMK's tools name the keymap's folder after it.

- **Default** (rule `keymap`, `qmkDefault.keymap`): `yakbd`.
- 1 to 64 ASCII letters, digits, `_` and `-`.

**Examples**

```json
"yakbd"
```

```json
"fo_fo"
```

**Invalid example**

Rejected: a keymap name has no spaces.

```json
"my keymap"
```

### `targets.qmk.keys`

The keys of the board's layout macro in its order: per key the position of this file, its matrix place and an optional keycode.

- **Type:** array of object with `position`, `matrix`, `keycode`
- **Rules:** at least 1 item; at most 1024 items
- **Required:** no
- **Each item:** [`[]`](#targetsqmkkeys-each-item)
- **Specification:** [SPEC §16.13 targets.qmk](../SPEC.md#1613-targetsqmk), [targets/qmk §3 The board](../targets/qmk.md#3-the-board), [coverage/qmk §2 keymap.json](../coverage/qmk.md#2-keymapjson)

The keys of the layout macro `layout`, in the order of its key list in the board's `info.json` (the order of every layer of `keymap.json`). Each says which position of this file it is.

- No default in a build: without it a build is `qmk.boardMissing` (fatal).
- A tool that fills it from an `info.json` assigns positions by rule `positions` (`targets/qmk.md` §3), knowingly wrong for many boards. Such keys say so in `qmkDefault.positions`.
- A position bound in a built layer that no key names is left out (`qmk.positionWithoutBoardKey`).

**Example**

```json
[
  { "position": "KeyQ", "matrix": [0, 0] },
  { "position": "KeyW", "matrix": [0, 1] },
  { "matrix": [0, 2], "keycode": "KC_MUTE" }
]
```

**Invalid examples**

Rejected: a board has at least one key.

```json
[]
```

Rejected: a board key has position, matrix and keycode only.

```json
[{ "position": "KeyQ", "row": 0 }]
```

### `targets.qmk.keys[]` (each item)

One key of the board's layout macro: its position in this file, its matrix place and a pinned keycode.

- **Type:** object with `position`, `matrix`, `keycode`
- **Members:** [`position`](#targetsqmkkeysposition), [`matrix`](#targetsqmkkeysmatrix), [`keycode`](#targetsqmkkeyskeycode)

### `targets.qmk.keys[].position`

The position of the file this board key is; absent: the board key has none.

- **Type:** [`PositionId`](types.md#positionid-type)
- **Required:** no

The position of the file that this key of the board is. A board key without one types what `keycode` says, else nothing (`KC_NO`) in the base layer and falls through (`KC_TRNS`) in the others. Several board keys may have one position (two Space keys), and each types it. A position of the file (SPEC §19 item 1).

**Examples**

```json
"KeyQ"
```

```json
"Space"
```

### `targets.qmk.keys[].matrix`

The key's place in the board's switch matrix, [row, column], as info.json matrix gives it. The VIA and Vial outputs need it.

- **Type:** array of integer
- **Rules:** at least 2 items; at most 2 items; each item from 0 to 255
- **Required:** no
- **Items:** integer — A row or column number, 0 to 255.

The key's place in the switch matrix of the board, `[row, column]` as the `matrix` of its `info.json` layout entry gives it. The VIA and Vial outputs hold one keycode per matrix place and need it on every key (`qmk.matrixMissing`); `keymap.json` does not read it.

**Examples**

```json
[0, 0]
```

```json
[3, 11]
```

**Invalid examples**

Rejected: a matrix place is [row, column].

```json
[0]
```

Rejected: a row or column is at most 255.

```json
[0, 256]
```

### `targets.qmk.keys[].keycode`

A QMK keycode written for this key in the base layer as it stands, overriding its binding and rule keycode.

- **Type:** string
- **Rules:** matches `^[A-Za-z_][A-Za-z0-9_]*(\([A-Za-z0-9_(), |]*\))?$`
- **Required:** no

A QMK keycode the base layer holds for this key, written as it stands, in place of the key's binding and of rule `keycode` (`KC_MUTE`, `KC_F13`, `LT(1,KC_SPC)`). The VIA and Vial outputs write each name of it that `targets/qmk-default-keycode.tsv` holds in its `via` spelling, the rest as it stands. The build does not check it.

**Examples**

```json
"KC_MUTE"
```

```json
"KC_F13"
```

```json
"LT(1,KC_SPC)"
```

**Invalid example**

Rejected: a keycode has no spaces.

```json
"KC MUTE"
```

### `targets.qmk.matrix`

The size of the board's switch matrix, for the VIA and Vial outputs (rule matrix: one more than the largest row and column of keys).

- **Type:** object with `rows`, `cols`
- **Required:** no
- **Members:** [`rows`](#targetsqmkmatrixrows), [`cols`](#targetsqmkmatrixcols)
- **Specification:** [SPEC §16.13 targets.qmk](../SPEC.md#1613-targetsqmk), [targets/qmk §6 Outputs](../targets/qmk.md#6-outputs), [coverage/qmk §3 VIA .layout.json](../coverage/qmk.md#3-via-layoutjson)

The size of the switch matrix: VIA and Vial hold one keycode per place of it, row by row.

- **Default** (rule `matrix`, `qmkDefault.matrix`): one more than the largest row and the largest column of `keys[].matrix`.
- Places no key uses hold `KC_NO` in the VIA and Vial outputs.

**Example**

```json
{ "rows": 4, "cols": 12 }
```

**Invalid example**

Rejected: a matrix has at least one row.

```json
{ "rows": 0, "cols": 12 }
```

### `targets.qmk.matrix.rows`

The number of matrix rows, 1 to 256.

- **Type:** integer
- **Rules:** from 1 to 256
- **Required:** yes

The number of rows of the switch matrix, 1 to 256.

**Example**

```json
4
```

**Invalid example**

Rejected: a matrix has at least one row.

```json
0
```

### `targets.qmk.matrix.cols`

The number of matrix columns, 1 to 256.

- **Type:** integer
- **Rules:** from 1 to 256
- **Required:** yes

The number of columns of the switch matrix, 1 to 256.

**Example**

```json
12
```

**Invalid example**

Rejected: a matrix has at most 256 columns.

```json
257
```

### `targets.qmk.layers`

The layers built above the base layer, at most 15 (rule layers: none). Layer n of the firmware is entry n-1.

- **Type:** array of [`RemapLayer`](types.md#remaplayer-type)
- **Rules:** at most 15 items
- **Required:** no
- **Items:** [`RemapLayer`](types.md#remaplayer-type)
- **Specification:** [targets/qmk §4 Layers and modifiers](../targets/qmk.md#4-layers-and-modifiers)

The layers built above the base layer. Entry 1 is layer 1. Each types one modifier state while one of its keys is held (`RemapLayer`).

- **Default** (rule `layers`, `qmkDefault.layers`): none. Every modifier key stays the host's own key, and every modifier state other than the base state types what the host layout gives for the held modifiers and the base layer's press (`qmk.stateFromHost`, one entry per state not built).
- A state built here types its own bindings, and its keys send no modifier to the host.
- At most 15: layer numbers 0–15, the layers QMK's `LT` and `LM` reach. VIA and Vial hold at most `layerCount` layers in all (`qmk.tooManyLayers`).

**Examples**

```json
[{ "modifiers": ["altR"], "keys": ["AltRight"] }]
```

```json
[]
```

**Invalid example**

Rejected: layers is an array.

```json
{ "modifiers": ["altR"], "keys": ["AltRight"] }
```

### `targets.qmk.layerCount`

The number of layers the board's firmware holds for VIA and Vial, 1 to 32 (rule layerCount: 4).

- **Type:** integer
- **Rules:** from 1 to 32
- **Required:** no
- **Specification:** [SPEC §16.13 targets.qmk](../SPEC.md#1613-targetsqmk), [targets/qmk §6 Outputs](../targets/qmk.md#6-outputs)

The number of keymap layers the board's VIA or Vial firmware holds (QMK's `DYNAMIC_KEYMAP_LAYER_COUNT`). The VIA and Vial outputs write the built layers only; more built layers than this are `qmk.tooManyLayers`.

- **Default** (rule `layerCount`, `qmkDefault.layerCount`): 4, QMK's default.

**Examples**

```json
4
```

```json
8
```

**Invalid example**

Rejected: a board holds at least one layer.

```json
0
```

### `targets.qmk.onLoss`

Loss policy for the QMK keymap.json output and import: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/qmk §0 Principles](../targets/qmk.md#0-principles)

The loss policy of the `keymap.json` output and import (SPEC §17.2; the VIA and Vial outputs have their own, `targets.via.onLoss` and `targets.vial.onLoss`), for its `qmk.*` losses, its defaulted choices `qmkDefault.*` and the `general.*` losses it reports.

- Every use of a default rule is reported as `qmkDefault.<rule>` with policy `accept` by default. `"qmkDefault.*": "error"` makes the build fail unless every choice is pinned.
- Kinds of the target with their default policies (SPEC §17.3): `qmk.boardMissing`, `qmk.matrixMissing`, `qmk.viaIdMissing` and `qmk.malformed` (fatal); `qmk.noHardwareLayers`, `qmk.hostLayoutMissing`, `qmk.characterNotTypable`, `qmk.outputNotOneCharacter` and `qmk.tooManyLayers` (errors); `qmk.positionWithoutBoardKey`, `qmk.keycodeMissing`, `qmk.deadKeyNotCompiled`, `qmk.stateFromHost`, `qmk.layerKeyBound`, `qmk.transformNotCompiled`, `qmk.keycodeNotImported` and `qmk.layerNotImported` (warnings).

**Examples**

```json
{ "kinds": { "qmk.characterNotTypable": "accept", "qmk.stateFromHost": "accept" } }
```

```json
{ "default": "warning", "kinds": { "qmkDefault.*": "error" } }
```

**Invalid example**

Rejected: qmk.noSuchKind is not a loss kind.

```json
{ "kinds": { "qmk.noSuchKind": "error" } }
```

### `targets.via`

The VIA .layout.json output (SPEC §16.17): the board's USB vendor and product id and the file's name. The board comes from targets.qmk.

- **Type:** object
- **Required:** no
- **Members:** [`name`](#targetsvianame), [`vendorId`](#targetsviavendorid), [`productId`](#targetsviaproductid), [`onLoss`](#targetsviaonloss)
- **Specification:** [SPEC §16.17 targets.via](../SPEC.md#1617-targetsvia), [targets/qmk §6 Outputs](../targets/qmk.md#6-outputs), [coverage/qmk §3 VIA .layout.json](../coverage/qmk.md#3-via-layoutjson)

What the VIA `.layout.json` output needs besides the board of `targets.qmk` (`keyboard`, `layout`, `keys` with their `matrix`, `matrix`, `layerCount`, `layers`): the board's USB ids, which VIA checks before it loads the file. A VIA output without both ids is `qmk.viaIdMissing` (fatal; the way through is to give `vendorId` and `productId` here). `{}` adds the output with its default rules.

**Examples**

```json
{ "vendorId": "0x03A8", "productId": "0xA4F9" }
```

```json
{ "name": "Planck rev6", "vendorId": "0x03A8", "productId": "0xA4F9" }
```

```json
{}
```

**Invalid example**

Rejected: a vendor id starts with 0x.

```json
{ "vendorId": "03A8" }
```

### `targets.via.name`

The name the VIA file carries (rule viaName: metadata.name).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]{1,250}$`
- **Required:** no

The `name` of the VIA file. VIA shows it when the file belongs to another keyboard.

- **Default** (rule `viaName`, `qmkDefault.viaName`): `metadata.name`, cut to 250 characters.

**Example**

```json
"Planck rev6"
```

**Invalid example**

Rejected: a VIA name has at least one character.

```json
""
```

### `targets.via.vendorId`

The board's USB vendor id, 0x and four hexadecimal digits (info.json usb.vid).

- **Type:** string
- **Rules:** matches `^0x[0-9A-Fa-f]{4}$`
- **Required:** no

The board's USB vendor id as its `info.json` gives it (`usb.vid`): `0x` and four hexadecimal digits. VIA loads a file only on the board with this vendor and product id.

**Example**

```json
"0x03A8"
```

**Invalid example**

Rejected: a vendor id starts with 0x.

```json
"03A8"
```

### `targets.via.productId`

The board's USB product id, 0x and four hexadecimal digits (info.json usb.pid).

- **Type:** string
- **Rules:** matches `^0x[0-9A-Fa-f]{4}$`
- **Required:** no

The board's USB product id as its `info.json` gives it (`usb.pid`): `0x` and four hexadecimal digits.

**Example**

```json
"0xA4F9"
```

**Invalid example**

Rejected: a product id has four hexadecimal digits.

```json
"0xA4F"
```

### `targets.via.onLoss`

Loss policy for the VIA .layout.json output: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/qmk §0 Principles](../targets/qmk.md#0-principles)

The loss policy of the VIA `.layout.json` output (SPEC §17.2), for the `qmk.*` losses and `qmkDefault.*` choices it reports (`targets/qmk.md`) and the `general.*` losses. Looked up before the file-wide `onLoss`.

**Example**

```json
{ "kinds": { "qmk.characterNotTypable": "accept" } }
```

**Invalid example**

Rejected: via.noSuchKind is not a loss kind.

```json
{ "kinds": { "via.noSuchKind": "error" } }
```

### `targets.vial`

The Vial .vil output (SPEC §16.18): the board's keyboard id and layout options. The board comes from targets.qmk.

- **Type:** object with `uid`, `layoutOptions`, `onLoss`
- **Required:** no
- **Members:** [`uid`](#targetsvialuid), [`layoutOptions`](#targetsviallayoutoptions), [`onLoss`](#targetsvialonloss)
- **Specification:** [SPEC §16.18 targets.vial](../SPEC.md#1618-targetsvial), [targets/qmk §6 Outputs](../targets/qmk.md#6-outputs), [coverage/qmk §4 Vial .vil](../coverage/qmk.md#4-vial-vil)

What the Vial `.vil` output takes besides the board of `targets.qmk` (`keys` with their `matrix`, `matrix`, `layerCount`, `layers`). Every member has a default rule. `{}` adds the output with them.

**Examples**

```json
{ "uid": "12345678901234567890", "layoutOptions": 0 }
```

```json
{}
```

**Invalid example**

Rejected: a Vial uid is a string.

```json
{ "uid": 5 }
```

### `targets.vial.uid`

The board's Vial keyboard id as a decimal string, 0 to 18446744073709551615 (rule vialUid: 0).

- **Type:** string
- **Rules:** matches `^(0|[1-9][0-9]{0,18}|1[0-7][0-9]{18}|18[0-3][0-9]{17}|184[0-3][0-9]{16}|1844[0-5][0-9]{15}|18446[0-6][0-9]{14}|184467[0-3][0-9]{13}|1844674[0-3][0-9]{12}|184467440[0-6][0-9]{10}|1844674407[0-2][0-9]{9}|18446744073[0-6][0-9]{8}|1844674407370[0-8][0-9]{6}|18446744073709[0-4][0-9]{5}|184467440737095[0-4][0-9]{4}|1844674407370955[0-0][0-9]{3}|18446744073709551[0-5][0-9]{2}|184467440737095516[0-0][0-9]{1}|1844674407370955161[0-4][0-9]{0}|18446744073709551615)$`
- **Required:** no

The board's Vial keyboard id (`VIAL_KEYBOARD_UID`), the unsigned 64-bit number `uid` of a `.vil` file, held as a decimal string because it can exceed the integers JSON readers hold exactly. The output writes it as a JSON number. Vial asks before it loads a file whose `uid` is not the board's.

- **Default** (rule `vialUid`, `qmkDefault.vialUid`): `0`.

**Examples**

```json
"0"
```

```json
"12345678901234567890"
```

**Invalid examples**

Rejected: a Vial uid is at most 18446744073709551615.

```json
"18446744073709551616"
```

Rejected: a Vial uid is decimal.

```json
"0x10"
```

### `targets.vial.layoutOptions`

The Vial layout options the file sets, an unsigned 32-bit integer (rule vialLayoutOptions: 0).

- **Type:** integer
- **Rules:** from 0 to 4294967295
- **Required:** no

The `layout_options` value of the `.vil` file: Vial sets the board's layout options (the choices of its VIA definition, such as a split Backspace) to it when it loads the file.

- **Default** (rule `vialLayoutOptions`, `qmkDefault.vialLayoutOptions`): `0`, every option at its first choice.

**Examples**

```json
0
```

```json
3
```

**Invalid example**

Rejected: layout options are at least 0.

```json
-1
```

### `targets.vial.onLoss`

Loss policy for the Vial .vil output: its kinds entries come before the file's onLoss.kinds, its default before the file's default (SPEC §17.2).

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
- **Specification:** [SPEC §17.2 onLoss policy](../SPEC.md#172-onloss-policy), [SPEC §17.3 Loss kinds](../SPEC.md#173-loss-kinds), [targets/qmk §0 Principles](../targets/qmk.md#0-principles)

The loss policy of the Vial `.vil` output (SPEC §17.2), for the `qmk.*` losses and `qmkDefault.*` choices it reports (`targets/qmk.md`) and the `general.*` losses. Looked up before the file-wide `onLoss`.

**Example**

```json
{ "kinds": { "qmk.characterNotTypable": "accept" } }
```

**Invalid example**

Rejected: vial.noSuchKind is not a loss kind.

```json
{ "kinds": { "vial.noSuchKind": "error" } }
```
