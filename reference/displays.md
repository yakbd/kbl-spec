# `displays` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §12 displays](../SPEC.md#12-displays)) is the normative text: where the two differ, the specification wins.

What key caps show where the output is not a good label.

## Example

*No example yet: `examples/reference/displays.kbl.json`.*

## Contents

- [`displays`](#displays)
  - [`displays.entries`](#displaysentries)
    - [`displays.entries[]`](#displaysentries-each-item)
      - [`displays.entries[].output`](#displaysentriesoutput)
      - [`displays.entries[].keyId`](#displaysentrieskeyid)
      - [`displays.entries[].display`](#displaysentriesdisplay)
  - [`displays.baseCharacter`](#displaysbasecharacter)
  - [`displays.cldrSpecial`](#displayscldrspecial)

## Fields

### `displays`

Key-cap display data (SPEC §12).

- **Type:** object with `entries`, `baseCharacter`, `cldrSpecial`
- **Required:** no
- **Members:** [`displays.entries`](#displaysentries), [`displays.baseCharacter`](#displaysbasecharacter), [`displays.cldrSpecial`](#displayscldrspecial)

### `displays.entries`

Display rules.

- **Type:** array of object with `output`, `keyId`, `display`
- **Required:** no
- **Members:** [`displays.entries[]`](#displaysentries-each-item)

### `displays.entries[]` (each item)

One rule: for keys with this output, or for the key keyId.

- **Type:** object with `output`, `keyId`, `display`
- **Rules:** needs exactly one of `output`, `keyId`
- **Members:** [`displays.entries[].output`](#displaysentriesoutput), [`displays.entries[].keyId`](#displaysentrieskeyid), [`displays.entries[].display`](#displaysentriesdisplay)

### `displays.entries[].output`

Output whose keys get this cap.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** no

### `displays.entries[].keyId`

The key that gets this cap.

- **Type:** [`Id`](types.md#id-type)
- **Required:** no

### `displays.entries[].display`

Text to show.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** yes

### `displays.baseCharacter`

Base for combining marks instead of U+25CC.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `displays.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to displays, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.
