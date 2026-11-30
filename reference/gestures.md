# `flicks` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §11.1 flicks](../SPEC.md#111-flicks)) is the normative text: where the two differ, the specification wins.

Flick gestures of touch keys (long press and multi-tap are members of `keys`).

## Example

*No example yet: `examples/reference/gestures.kbl.json`.*

## Contents

- [`flicks`](#flicks)
  - [`flicks.*`](#flicks-each-value)
    - [`flicks.*.segments`](#flickssegments)
      - [`flicks.*.segments[]`](#flickssegments-each-item)
        - [`flicks.*.segments[].directions`](#flickssegmentsdirections)
        - [`flicks.*.segments[].keyId`](#flickssegmentskeyid)
    - [`flicks.*.cldrSpecial`](#flickscldrspecial)

## Fields

### `flicks`

Flicks by FlickId (SPEC §11.1).

- **Type:** map from [`Id`](types.md#id-type) to object with `segments`, `cldrSpecial`
- **Required:** no
- **Members:** [`flicks.*`](#flicks-each-value)

### `flicks.*` (each value)

A flick set (SPEC §11.1).

- **Type:** object with `segments`, `cldrSpecial`
- **Members:** [`flicks.*.segments`](#flickssegments), [`flicks.*.cldrSpecial`](#flickscldrspecial)

### `flicks.*.segments`

Flick paths and their results.

- **Type:** array of object with `directions`, `keyId`
- **Rules:** at least 1 item
- **Required:** yes
- **Members:** [`flicks.*.segments[]`](#flickssegments-each-item)

### `flicks.*.segments[]` (each item)

One flick segment.

- **Type:** object with `directions`, `keyId`
- **Members:** [`flicks.*.segments[].directions`](#flickssegmentsdirections), [`flicks.*.segments[].keyId`](#flickssegmentskeyid)

### `flicks.*.segments[].directions`

Path of directions.

- **Type:** array of string, one of `"n"`, `"e"`, `"s"`, `"w"`, `"ne"`, `"nw"`, `"se"`, `"sw"`
- **Rules:** at least 1 item
- **Required:** yes
- **Items:** string, one of `"n"`, `"e"`, `"s"`, `"w"`, `"ne"`, `"nw"`, `"se"`, `"sw"` — A direction.

### `flicks.*.segments[].keyId`

The resulting key.

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

### `flicks.*.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this flick, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.
