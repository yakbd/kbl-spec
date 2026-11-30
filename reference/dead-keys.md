# `deadKeys` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §10 deadKeys](../SPEC.md#10-deadkeys)) is the normative text: where the two differ, the specification wins.

Dead keys and their tables.

## Example

*No example yet: `examples/reference/dead-keys.kbl.json`.*

## Contents

- [`deadKeys`](#deadkeys)
  - [`deadKeys.*`](#deadkeys-each-value)
    - [`deadKeys.*.spacing`](#deadkeysspacing)
    - [`deadKeys.*.name`](#deadkeysname)
    - [`deadKeys.*.entries`](#deadkeysentries)
      - [`deadKeys.*.entries[]`](#deadkeysentries-each-item)
        - [`deadKeys.*.entries[].base`](#deadkeysentriesbase)
        - [`deadKeys.*.entries[].result`](#deadkeysentriesresult)
    - [`deadKeys.*.noMatch`](#deadkeysnomatch)
    - [`deadKeys.*.display`](#deadkeysdisplay)

## Fields

### `deadKeys`

Dead keys by DeadKeyId (SPEC §10).

- **Type:** map from [`Id`](types.md#id-type) to object
- **Required:** no
- **Members:** [`deadKeys.*`](#deadkeys-each-value)

### `deadKeys.*` (each value)

A dead key (SPEC §10).

- **Type:** object
- **Members:** [`deadKeys.*.spacing`](#deadkeysspacing), [`deadKeys.*.name`](#deadkeysname), [`deadKeys.*.entries`](#deadkeysentries), [`deadKeys.*.noMatch`](#deadkeysnomatch), [`deadKeys.*.display`](#deadkeysdisplay)

### `deadKeys.*.spacing`

Text the dead key stands for when it does not combine; default Windows dead character.

- **Type:** [`TextOrUnits`](types.md#textorunits-type)
- **Required:** yes

### `deadKeys.*.name`

Name of the dead key (.klc KEYNAME_DEAD).

- **Type:** [`Text`](types.md#text-type)
- **Required:** no

### `deadKeys.*.entries`

Composition table in order; first match wins.

- **Type:** array of object with `base`, `result`
- **Required:** yes
- **Members:** [`deadKeys.*.entries[]`](#deadkeysentries-each-item)

### `deadKeys.*.entries[]` (each item)

A dead-key table entry (SPEC §10).

- **Type:** object with `base`, `result`
- **Members:** [`deadKeys.*.entries[].base`](#deadkeysentriesbase), [`deadKeys.*.entries[].result`](#deadkeysentriesresult)

### `deadKeys.*.entries[].base`

The input that composes: text, another dead key, or code units.

- **Type:** [`Text`](types.md#text-type) or [`DeadKeyRef`](types.md#deadkeyref-type) or [`CodeUnits`](types.md#codeunits-type)
- **Required:** yes
- **One of:**
  - [`Text`](types.md#text-type)
  - [`DeadKeyRef`](types.md#deadkeyref-type)
  - [`CodeUnits`](types.md#codeunits-type)

### `deadKeys.*.entries[].result`

The result: text, a chained dead key, or code units.

- **Type:** [`Text`](types.md#text-type) or [`DeadKeyRef`](types.md#deadkeyref-type) or [`CodeUnits`](types.md#codeunits-type)
- **Required:** yes
- **One of:**
  - [`Text`](types.md#text-type)
  - [`DeadKeyRef`](types.md#deadkeyref-type)
  - [`CodeUnits`](types.md#codeunits-type)

### `deadKeys.*.noMatch`

Behaviour when the next input has no entry (default emitBoth).

- **Type:** string, one of `"emitBoth"`, `"emitText"`, `"emitSpacing"`, `"emitNothing"`
- **Required:** no

### `deadKeys.*.display`

Key-cap text if different from spacing.

- **Type:** [`MarkedText`](types.md#markedtext-type)
- **Required:** no
