# `extensions` and `cldrSpecial` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §18 Extensions and CLDR special](../SPEC.md#18-extensions-and-cldr-special)) is the normative text: where the two differ, the specification wins.

Data of other tools, and CLDR `special` elements kept verbatim.

## Example

*No example yet: `examples/reference/extensions.kbl.json`.*

## Contents

- [`extensions`](#extensions)
- [`cldrSpecial`](#cldrspecial)

## Fields

### `extensions`

Data of other tools, by URI or reverse-DNS name (SPEC §18).

- **Type:** map from string to any JSON value
- **Rules:** names match `^([a-z][a-z0-9+.-]*:.+|[a-z0-9-]+(\.[a-z0-9-]+)+)$`
- **Required:** no
- **Values:** any JSON value

### `cldrSpecial`

Complete XML text of each CLDR <special> element whose parent corresponds to keyboard3 (and keys, flicks, variables with a kbl:parent comment), in document order (SPEC §18).

- **Type:** array of string
- **Required:** no
- **Items:** string — The XML text of one <special> element.
