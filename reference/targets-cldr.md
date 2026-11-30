# `targets.cldr` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.3 targets.cldr](../SPEC.md#163-targetscldr)) is the normative text: where the two differ, the specification wins.

The CLDR Keyboard 3.0 XML build options of a layout. What the XML holds and how it maps: [coverage/cldr-keyboard3.md](../coverage/cldr-keyboard3.md).

## Example

*No example yet: `examples/reference/targets-cldr.kbl.json`.*

## Contents

- [`targets.cldr`](#targetscldr)
  - [`targets.cldr.conformsTo`](#targetscldrconformsto)
  - [`targets.cldr.locale`](#targetscldrlocale)
  - [`targets.cldr.carryInSpecial`](#targetscldrcarryinspecial)
  - [`targets.cldr.onLoss`](#targetscldronloss)

## Fields

### `targets.cldr`

CLDR conversion choices (SPEC §16.3).

- **Type:** object
- **Required:** no
- **Members:** [`targets.cldr.conformsTo`](#targetscldrconformsto), [`targets.cldr.locale`](#targetscldrlocale), [`targets.cldr.carryInSpecial`](#targetscldrcarryinspecial), [`targets.cldr.onLoss`](#targetscldronloss)

### `targets.cldr.conformsTo`

keyboard3/@conformsTo to write.

- **Type:** integer
- **Rules:** at least 45
- **Required:** no

### `targets.cldr.locale`

keyboard3/@locale if different from metadata.id.

- **Type:** string
- **Required:** no

### `targets.cldr.carryInSpecial`

Carry kbl-only data in a <special> element (default true).

- **Type:** boolean
- **Required:** no

### `targets.cldr.onLoss`

Loss policy for CLDR conversion.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
