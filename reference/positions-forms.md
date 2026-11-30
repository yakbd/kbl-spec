# `positions` and `forms` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §6.1 positions](../SPEC.md#61-positions), [SPEC §6.2 forms](../SPEC.md#62-forms)) is the normative text: where the two differ, the specification wins.

The physical keys (positions) and the hardware arrangements they form.

## Example

*No example yet: `examples/reference/positions-forms.kbl.json`.*

## Contents

- [`positions`](#positions)
  - [`positions.*`](#positions-each-value)
    - [`positions.*.scanCode`](#positionsscancode)
    - [`positions.*.name`](#positionsname)
    - [`positions.*.numLock`](#positionsnumlock)
    - [`positions.*.description`](#positionsdescription)
- [`forms`](#forms)
  - [`forms.*`](#forms-each-value)
    - [`forms.*.rows`](#formsrows)
      - [`forms.*.rows[]`](#formsrows-each-item)
    - [`forms.*.cldrSpecial`](#formscldrspecial)

## Fields

### `positions`

Physical keys by PositionId (SPEC §6.1).

- **Type:** map from [`PositionId`](types.md#positionid-type) to object
- **Required:** no
- **Members:** [`positions.*`](#positions-each-value)

### `positions.*` (each value)

A physical key (SPEC §6.1).

- **Type:** object
- **Members:** [`positions.*.scanCode`](#positionsscancode), [`positions.*.name`](#positionsname), [`positions.*.numLock`](#positionsnumlock), [`positions.*.description`](#positionsdescription)

### `positions.*.scanCode`

Set-1 scan code: 2 hex digits, or E0xx / E1xx.

- **Type:** string
- **Rules:** matches `^([0-9A-Fa-f]{2}|[Ee][01][0-9A-Fa-f]{2})$`
- **Required:** no

### `positions.*.name`

The key's display name (Windows key names, .klc KEYNAME).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `positions.*.numLock`

The key is a number-pad key subject to Num Lock (SPEC §14.1).

- **Type:** boolean
- **Required:** no

### `positions.*.description`

Free text.

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `forms`

Hardware forms by FormId (SPEC §6.2).

- **Type:** map from [`Id`](types.md#id-type) to object with `rows`, `cldrSpecial`
- **Rules:** no name `"touch"`
- **Required:** no
- **Members:** [`forms.*`](#forms-each-value)

### `forms.*` (each value)

A hardware form (SPEC §6.2).

- **Type:** object with `rows`, `cldrSpecial`
- **Members:** [`forms.*.rows`](#formsrows), [`forms.*.cldrSpecial`](#formscldrspecial)

### `forms.*.rows`

Rows top to bottom, each a list of positions left to right.

- **Type:** array of array of [`PositionId`](types.md#positionid-type)
- **Rules:** at least 1 item
- **Required:** yes
- **Members:** [`forms.*.rows[]`](#formsrows-each-item)

### `forms.*.rows[]` (each item)

One row.

- **Type:** array of [`PositionId`](types.md#positionid-type)
- **Items:** [`PositionId`](types.md#positionid-type)

### `forms.*.cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to this form, in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.
