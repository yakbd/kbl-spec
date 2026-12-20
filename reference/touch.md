# `touch` reference

> Reference of the `.kbl.json` format, version 0.13, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`. Every example on this page is checked against the schema. The specification ([SPEC §9.4 touch](../SPEC.md#94-touch)) is the normative text: where the two differ, the specification wins.

Touch layouts: layer sets for on-screen keyboards, with rows, sizes and layer switches.

## Example

[`examples/reference/touch.kbl.json`](../examples/reference/touch.kbl.json) is a complete, valid file; the lines of `touch` are marked. Reference example for touch: a phone set with relative row heights, a one-shot shift layer (returnLayerId), caps lock on a double tap of shift, a next-keyboard key and a hint; a landscape phone set; and a tablet set whose bottom row the target adds (systemRow).

```json {64-241}
{
  "$schema": "https://yakbd.github.io/kbl-spec/schema/0.13/kbl.schema.json",
  "kbl": "0.13",
  "metadata": {
    "id": "en-t-k0-kbltouch2",
    "name": "Touch layer sets (example)",
    "license": "MIT-0",
    "description": "Reference example for touch: a phone set with relative row heights, a one-shot shift layer (returnLayerId), caps lock on a double tap of shift, a next-keyboard key and a hint; a landscape phone set; and a tablet set whose bottom row the target adds (systemRow)."
  },
  "keys": {
    "shift": {
      "function": "shift",
      "layerId": "shift",
      "multiTapKeyIds": [
        "capsLock"
      ]
    },
    "unshift": {
      "function": "shift",
      "layerId": "base"
    },
    "capsLock": {
      "function": "capsLock",
      "layerId": "caps"
    },
    "capsOff": {
      "function": "capsLock",
      "layerId": "base"
    },
    "bksp": {
      "function": "backspace",
      "width": 1.5
    },
    "enter": {
      "function": "enter",
      "width": 2
    },
    "globe": {
      "function": "nextKeyboard"
    },
    "e": {
      "output": "e",
      "longPressKeyIds": [
        "e-acute"
      ],
      "longPressDefaultKeyId": "e-acute",
      "hint": "é"
    },
    "E": {
      "output": "E",
      "longPressKeyIds": [
        "E-acute"
      ],
      "longPressDefaultKeyId": "E-acute",
      "hint": "É"
    },
    "e-acute": {
      "output": "é"
    },
    "E-acute": {
      "output": "É"
    }
  },
  "touch": [
    {
      "deviceClass": "phone",
      "orientation": "portrait",
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "q",
              "w",
              "e",
              "r"
            ],
            [
              "shift",
              "a",
              "s",
              "bksp"
            ],
            [
              "globe",
              "space",
              "enter"
            ]
          ],
          "rowHeights": [
            1,
            1,
            1.2
          ]
        },
        {
          "id": "shift",
          "modifiers": [
            [
              "shift"
            ]
          ],
          "returnLayerId": "base",
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R"
            ],
            [
              "unshift",
              "A",
              "S",
              "bksp"
            ],
            [
              "globe",
              "space",
              "enter"
            ]
          ],
          "rowHeights": [
            1,
            1,
            1.2
          ]
        },
        {
          "id": "caps",
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R"
            ],
            [
              "capsOff",
              "A",
              "S",
              "bksp"
            ],
            [
              "globe",
              "space",
              "enter"
            ]
          ],
          "rowHeights": [
            1,
            1,
            1.2
          ]
        }
      ]
    },
    {
      "orientation": "landscape",
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "q",
              "w",
              "e",
              "r",
              "a",
              "s",
              "bksp"
            ],
            [
              "globe",
              "space",
              "enter"
            ]
          ]
        }
      ]
    },
    {
      "minDeviceWidth": 150,
      "deviceClass": "tablet",
      "systemRow": true,
      "layers": [
        {
          "id": "base",
          "rows": [
            [
              "q",
              "w",
              "e",
              "r",
              "bksp"
            ],
            [
              "shift",
              "a",
              "s"
            ]
          ]
        },
        {
          "id": "shift",
          "returnLayerId": "base",
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "bksp"
            ],
            [
              "unshift",
              "A",
              "S"
            ]
          ]
        },
        {
          "id": "caps",
          "rows": [
            [
              "Q",
              "W",
              "E",
              "R",
              "bksp"
            ],
            [
              "capsOff",
              "A",
              "S"
            ]
          ]
        }
      ]
    }
  ]
}
```

## Contents

- [`touch`](#touch)
  - [`touch[]`](#touch-each-item)
    - [`touch[].minDeviceWidth`](#touchmindevicewidth)
    - [`touch[].layers`](#touchlayers)
      - [`touch[].layers[]`](#touchlayers-each-item)
        - [`touch[].layers[].id`](#touchlayersid)
        - [`touch[].layers[].modifiers`](#touchlayersmodifiers)
        - [`touch[].layers[].rows`](#touchlayersrows)
          - [`touch[].layers[].rows[]`](#touchlayersrows-each-item)
            - [`touch[].layers[].rows[][]`](#touchlayersrows-each-item-of-each-item)
        - [`touch[].layers[].cldrSpecial`](#touchlayerscldrspecial)
          - [`touch[].layers[].cldrSpecial[]`](#touchlayerscldrspecial-each-item)
        - [`touch[].layers[].rowHeights`](#touchlayersrowheights)
          - [`touch[].layers[].rowHeights[]`](#touchlayersrowheights-each-item)
        - [`touch[].layers[].returnLayerId`](#touchlayersreturnlayerid)
    - [`touch[].cldrSpecial`](#touchcldrspecial)
      - [`touch[].cldrSpecial[]`](#touchcldrspecial-each-item)
    - [`touch[].orientation`](#touchorientation)
    - [`touch[].deviceClass`](#touchdeviceclass)
    - [`touch[].systemRow`](#touchsystemrow)

## Fields

### `touch`

Touch layouts (SPEC §9.4), one layer set per device width and orientation.

- **Type:** array of object
- **Required:** no
- **Each item:** [`[]`](#touch-each-item)
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch), [SPEC §14.4 Touch](../SPEC.md#144-touch)

The touch layouts, an array of TouchLayerSet (CLDR `layers formId="touch"`). At most one set per combination of `minDeviceWidth` (or none) and `orientation` (or none). The set for the current screen is chosen as SPEC §14.4 step 1 says. Each set has a layer `base`. A file needs `hardware` or `touch` to describe a usable layout.

**Example**

```json
[{ "layers": [{ "id": "base", "rows": [["q", "w", "e"], ["space"]] }] }]
```

**Invalid example**

Rejected: touch is an array of layer sets.

```json
{ "layers": [] }
```

### `touch[]` (each item)

A touch layer set (SPEC §9.4): the layers of one touch layout for a device width and orientation.

- **Type:** object
- **Members:** [`minDeviceWidth`](#touchmindevicewidth), [`layers`](#touchlayers), [`cldrSpecial`](#touchcldrspecial), [`orientation`](#touchorientation), [`deviceClass`](#touchdeviceclass), [`systemRow`](#touchsystemrow)
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch)

One touch layout (CLDR `layers formId="touch"`), for devices at least `minDeviceWidth` millimetres wide and, optionally, one orientation. Its layers start at `base`. When no set fits, an implementation may show the hardware layers as a touch layout.

**Examples**

```json
{ "layers": [{ "id": "base", "rows": [["q", "w", "e"], ["space"]] }] }
```

```json
{
  "minDeviceWidth": 150,
  "deviceClass": "tablet",
  "systemRow": true,
  "layers": [{ "id": "base", "rows": [["q", "w", "e"]] }]
}
```

**Invalid examples**

Rejected: a touch set needs layers.

```json
{ "minDeviceWidth": 90 }
```

Rejected: a touch set has no formId; touch is implied.

```json
{ "layers": [{ "id": "base", "rows": [["q"]] }], "formId": "touch" }
```

### `touch[].minDeviceWidth`

The minimum width of the touch surface in millimetres (1–999) from which the set applies.

- **Type:** integer
- **Rules:** from 1 to 999
- **Required:** no
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch), [SPEC §14.4 Touch](../SPEC.md#144-touch)

The minimum width of the touch surface, in millimetres (1–999), from which the set applies (CLDR's meaning). Of the sets that fit the current width and orientation, the one with the largest `minDeviceWidth` wins, and an absent width counts as 0 (SPEC §14.4 step 1). No two sets may have the same width (or both none) and the same `orientation` (or both none). Writers that need a device class derive it from this width when `deviceClass` is absent.

**Examples**

```json
90
```

```json
150
```

**Invalid example**

Rejected: the width is 1 to 999 mm.

```json
1000
```

### `touch[].layers`

The set's layers; one of them has the id base.

- **Type:** array of object
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#touchlayers-each-item)
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

The layers of the set; one has the id `base` (`general.touchBaseMissing`), where the layout starts and restarts when the set is chosen again. Every `layerId` of a key placed here and every `returnLayerId` names a layer of this set.

**Example**

```json
[{ "id": "base", "rows": [["q", "w", "e"], ["space"]] }]
```

**Invalid example**

Rejected: a touch set has at least one layer.

```json
[]
```

### `touch[].layers[]` (each item)

A touch layer (SPEC §9.4): an id, rows of KeyIds, row heights and an optional return layer.

- **Type:** object
- **Members:** [`id`](#touchlayersid), [`modifiers`](#touchlayersmodifiers), [`rows`](#touchlayersrows), [`cldrSpecial`](#touchlayerscldrspecial), [`rowHeights`](#touchlayersrowheights), [`returnLayerId`](#touchlayersreturnlayerid)
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch)

One layer of a touch layout: its `id`, its `rows` of KeyIds, optional relative `rowHeights`, an optional one-shot `returnLayerId`, and the `modifiers` it stands for. Layers switch by keys with `layerId`.

**Examples**

```json
{ "id": "base", "rows": [["q", "w", "e"], ["shift", "space"]] }
```

```json
{
  "id": "shift",
  "rows": [["Q", "W", "E"], ["unshift", "space"]],
  "returnLayerId": "base",
  "rowHeights": [1, 1.2]
}
```

**Invalid examples**

Rejected: a touch layer needs an id.

```json
{ "rows": [["q"]] }
```

Rejected: a touch layer needs rows.

```json
{ "id": "base" }
```

### `touch[].layers[].id`

The layer's id; one layer of each set is base.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch)

The layer's id, required on touch: keys switch to layers by id (`layerId`, `returnLayerId`). Each set has a layer `base`, where the layout starts (`general.touchBaseMissing`).

**Examples**

```json
"base"
```

```json
"shift"
```

```json
"symbols"
```

### `touch[].layers[].modifiers`

The modifier states the layer stands for; they never change what its keys emit.

- **Type:** [`Modifiers`](types.md#modifiers-type)
- **Required:** no
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch), [SPEC §14.4 Touch](../SPEC.md#144-touch)

The modifier sets the layer stands for (as in CLDR). They never change what the layer's keys emit, which is always the key's own output. A target may use them to show the layer while a physical modifier is held (SPEC §14.4 step 6).

**Example**

```json
[["shift"]]
```

### `touch[].layers[].rows`

The rows, top to bottom, each an array of KeyIds left to right.

- **Type:** array of array of [`Id`](types.md#id-type)
- **Rules:** at least 1 item
- **Required:** yes
- **Each item:** [`[]`](#touchlayersrows-each-item)
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch)

The rows of the layer, top to bottom, each an array of KeyIds left to right. Implied keys (`a`, `1`, `space`, `gap`) need no definition. With the set's `systemRow` the rows leave out the bottom row. A key never spans several rows.

**Example**

```json
[["q", "w", "e"], ["a", "s", "d"], ["shift", "z", "x", "bksp"], ["space"]]
```

**Invalid examples**

Rejected: a touch layer has at least one row.

```json
[]
```

Rejected: rows is an array of rows, each an array of KeyIds.

```json
["q", "w", "e"]
```

### `touch[].layers[].rows[]` (each item)

One row, its KeyIds left to right.

- **Type:** array of [`Id`](types.md#id-type)
- **Each item:** [`[]`](#touchlayersrows-each-item-of-each-item)

**Example**

```json
["q", "w", "e", "r", "t", "y"]
```

### `touch[].layers[].rows[][]` (each item of each item)

A KeyId placed in this row.

- **Type:** [`Id`](types.md#id-type)

**Examples**

```json
"q"
```

```json
"shift"
```

```json
"gap"
```

### `touch[].layers[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this layer, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#touchlayerscldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this layer, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `touch[].layers[].cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```

### `touch[].layers[].rowHeights`

The height of each row, in order, relative to the others; exactly one per row; default 1 each.

- **Type:** array of number
- **Rules:** at least 1 item
- **Required:** no
- **Each item:** [`[]`](#touchlayersrowheights-each-item)
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch), [SPEC §19 Validation rules beyond the schema](../SPEC.md#19-validation-rules-beyond-the-schema)

The height of each row, in order, relative to the others: a row of height 2 is twice as tall as one of height 1. The target chooses the keyboard's height and the rows share it in this proportion. Exactly one entry per row (`general.rowHeightsMismatch`). Default: every row 1. CLDR writers report `cldr.touchDataDropped`.

**Example**

```json
[1, 1, 1, 1.2]
```

**Invalid examples**

Rejected: rowHeights has one entry per row; leave it out for equal rows.

```json
[]
```

Rejected: a row height is at least 0.01.

```json
[1, 0]
```

### `touch[].layers[].rowHeights[]` (each item)

The height of one row relative to the others, 0.01–100.

- **Type:** number
- **Rules:** from 0.01 to 100

**Examples**

```json
1
```

```json
1.2
```

### `touch[].layers[].returnLayerId`

After a key of this layer without a layerId of its own, switch to this layer (a one-shot layer).

- **Type:** [`Id`](types.md#id-type)
- **Required:** no
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch), [SPEC §14.4 Touch](../SPEC.md#144-touch)

After a key of this layer that has no `layerId` of its own is pressed, the layout switches to this layer: a one-shot layer, such as a shift layer that returns to `base` after one letter (SPEC §14.4 step 3). It must name a layer of the same set (`general.unresolvedReference`). Default: none, the layer stays. A caps layer has none.

**Example**

```json
"base"
```

### `touch[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this layers element, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Each item:** [`[]`](#touchcldrspecial-each-item)
- **Specification:** [SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)

The CLDR `<special>` elements of the CLDR element that corresponds to this layers element, each kept as its complete XML text and in document order, so that a CLDR file round-trips. Only the CLDR writer puts them back; every other output drops them and reports `general.extensionDropped`. Members this specification does not define belong in `extensions`.

**Example**

```json
["<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"]
```

**Invalid example**

Rejected: cldrSpecial is an array of strings, even for one element.

```json
"<special/>"
```

### `touch[].cldrSpecial[]` (each item)

The complete XML text of one CLDR <special> element, kept verbatim.

- **Type:** string

**Example**

```json
"<special xmlns:ex=\"https://example.org/ns\"><ex:note>kept verbatim</ex:note></special>"
```

### `touch[].orientation`

The screen orientation the set is for: portrait or landscape; default both.

- **Type:** string, one of `"portrait"`, `"landscape"`
- **Required:** no
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch), [SPEC §14.4 Touch](../SPEC.md#144-touch)

The set is only for this screen orientation. Default: both. Of two candidate sets with the same width, the one that names the current orientation wins. A phone layout that should stay in landscape gives its sets orientations rather than relying on width (SPEC §14.4 step 1). CLDR writers report `cldr.touchDataDropped`.

**Examples**

```json
"portrait"
```

```json
"landscape"
```

**Invalid example**

Rejected: leave orientation out for both orientations.

```json
"both"
```

### `touch[].deviceClass`

The device class the set is for (phone or tablet), a label for formats that name one.

- **Type:** string, one of `"phone"`, `"tablet"`
- **Required:** no
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch)

A label naming the kind of device the set is for, for formats and targets that sort layouts by device class (kbdgen, Keyman). It never changes which set is chosen. No default in the file: a writer that needs a class takes `tablet` when `minDeviceWidth` is 90 or more, else `phone`, and reports `general.deviceClassDerived`.

**Examples**

```json
"phone"
```

```json
"tablet"
```

**Invalid example**

Rejected: the device classes are phone and tablet.

```json
"desktop"
```

### `touch[].systemRow`

true: the rows leave out the bottom row and the target adds its own. Default false.

- **Type:** boolean
- **Required:** no
- **Specification:** [SPEC §9.4 touch](../SPEC.md#94-touch)

`true`: the layers' rows leave out the bottom row of next-keyboard, layer-switch, space and enter keys, and the target adds the platform's own bottom row below the rows of every layer (the target's document says what it holds). Default `false`: the rows are the whole layout. CLDR writers report `cldr.touchDataDropped`.

**Examples**

```json
true
```

```json
false
```

**Invalid example**

Rejected: systemRow is a JSON boolean.

```json
"auto"
```
