# `targets.klc` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.2 targets.klc](../SPEC.md#162-targetsklc)) is the normative text: where the two differ, the specification wins.

The `.klc` (MSKLC source) build options of a layout. Every other `.klc` value comes from [`targets.windows`](targets-windows.md) and the Windows default rules.

## Example

*No example yet: `examples/reference/targets-klc.kbl.json`.*

## Contents

- [`targets.klc`](#targetsklc)
  - [`targets.klc.msklcEditorCompatible`](#targetsklcmsklceditorcompatible)
  - [`targets.klc.versionLine`](#targetsklcversionline)
  - [`targets.klc.onLoss`](#targetsklconloss)

## Fields

### `targets.klc`

.klc conversion choices (SPEC §16.2).

- **Type:** object with `msklcEditorCompatible`, `versionLine`, `onLoss`
- **Required:** no
- **Members:** [`targets.klc.msklcEditorCompatible`](#targetsklcmsklceditorcompatible), [`targets.klc.versionLine`](#targetsklcversionline), [`targets.klc.onLoss`](#targetsklconloss)

### `targets.klc.msklcEditorCompatible`

Write only what the MSKLC editor keeps (default false).

- **Type:** boolean
- **Required:** no

### `targets.klc.versionLine`

Text of the VERSION line.

- **Type:** string
- **Required:** no

### `targets.klc.onLoss`

Loss policy for .klc conversion.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
