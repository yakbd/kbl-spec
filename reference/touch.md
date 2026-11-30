# `touch` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §9.4 touch](../SPEC.md#94-touch)) is the normative text: where the two differ, the specification wins.

Touch layouts: layer sets for on-screen keyboards, with rows, sizes and layer switches.

## Example

*No example yet: `examples/reference/touch.kbl.json`.*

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
        - [`touch[].layers[].cldrSpecial`](#touchlayerscldrspecial)
        - [`touch[].layers[].rowHeights`](#touchlayersrowheights)
        - [`touch[].layers[].returnLayerId`](#touchlayersreturnlayerid)
    - [`touch[].cldrSpecial`](#touchcldrspecial)
    - [`touch[].orientation`](#touchorientation)
    - [`touch[].deviceClass`](#touchdeviceclass)
    - [`touch[].systemRow`](#touchsystemrow)

## Fields

### `touch`

Touch layouts (SPEC §9.4).

- **Type:** array of object
- **Required:** no
- **Members:** [`touch[]`](#touch-each-item)

### `touch[]` (each item)

A touch layer set.

- **Type:** object
- **Members:** [`touch[].minDeviceWidth`](#touchmindevicewidth), [`touch[].layers`](#touchlayers), [`touch[].cldrSpecial`](#touchcldrspecial), [`touch[].orientation`](#touchorientation), [`touch[].deviceClass`](#touchdeviceclass), [`touch[].systemRow`](#touchsystemrow)

### `touch[].minDeviceWidth`

Minimum device width in millimetres.

- **Type:** integer
- **Rules:** from 1 to 999
- **Required:** no

### `touch[].layers`

The layers.

- **Type:** array of object
- **Rules:** at least 1 item
- **Required:** yes
- **Members:** [`touch[].layers[]`](#touchlayers-each-item)

### `touch[].layers[]` (each item)

A touch layer (SPEC §9.4).

- **Type:** object
- **Members:** [`touch[].layers[].id`](#touchlayersid), [`touch[].layers[].modifiers`](#touchlayersmodifiers), [`touch[].layers[].rows`](#touchlayersrows), [`touch[].layers[].cldrSpecial`](#touchlayerscldrspecial), [`touch[].layers[].rowHeights`](#touchlayersrowheights), [`touch[].layers[].returnLayerId`](#touchlayersreturnlayerid)

### `touch[].layers[].id`

Layer id; one layer of a set is base.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

### `touch[].layers[].modifiers`

Optional modifier sets.

- **Type:** [`Modifiers`](types.md#modifiers-type)
- **Required:** no

### `touch[].layers[].rows`

Rows of KeyIds.

- **Type:** array of array of [`Id`](types.md#id-type)
- **Rules:** at least 1 item
- **Required:** yes
- **Members:** [`touch[].layers[].rows[]`](#touchlayersrows-each-item)

### `touch[].layers[].rows[]` (each item)

One row.

- **Type:** array of [`Id`](types.md#id-type)
- **Items:** [`Id`](types.md#id-type)

### `touch[].layers[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this layer, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.

### `touch[].layers[].rowHeights`

The height of each row, in order, relative to each other; default 1 each.

- **Type:** array of number
- **Rules:** at least 1 item; each item from 0.01 to 100
- **Required:** no
- **Items:** number — Height of one row, relative to the others.

### `touch[].layers[].returnLayerId`

After a key of this layer without a layerId of its own, switch to this layer.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no

### `touch[].cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this layers element, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.

### `touch[].orientation`

The screen orientation this set is for; default both.

- **Type:** string, one of `"portrait"`, `"landscape"`
- **Required:** no

### `touch[].deviceClass`

The device class this set is for, a label for formats that name one.

- **Type:** string, one of `"phone"`, `"tablet"`
- **Required:** no

### `touch[].systemRow`

true: the rows leave out the bottom row and the target adds its own. Default false.

- **Type:** boolean
- **Required:** no
