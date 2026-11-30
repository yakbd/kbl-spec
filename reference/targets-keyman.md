# `targets.keyman` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.10 targets.keyman](../SPEC.md#1610-targetskeyman)) is the normative text: where the two differ, the specification wins.

The Keyman package build options of a layout. The target's build rules: [targets/keyman.md](../targets/keyman.md).

## Example

*No example yet: `examples/reference/targets-keyman.kbl.json`.*

## Contents

- [`targets.keyman`](#targetskeyman)
  - [`targets.keyman.keyboardId`](#targetskeymankeyboardid)
  - [`targets.keyman.packageId`](#targetskeymanpackageid)
  - [`targets.keyman.name`](#targetskeymanname)
  - [`targets.keyman.version`](#targetskeymanversion)
  - [`targets.keyman.copyright`](#targetskeymancopyright)
  - [`targets.keyman.languages`](#targetskeymanlanguages)
  - [`targets.keyman.kmcVersion`](#targetskeymankmcversion)
  - [`targets.keyman.route`](#targetskeymanroute)
  - [`targets.keyman.onLoss`](#targetskeymanonloss)

## Fields

### `targets.keyman`

Keyman package build choices (SPEC §16.10, targets/keyman.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.keyman.keyboardId`](#targetskeymankeyboardid), [`targets.keyman.packageId`](#targetskeymanpackageid), [`targets.keyman.name`](#targetskeymanname), [`targets.keyman.version`](#targetskeymanversion), [`targets.keyman.copyright`](#targetskeymancopyright), [`targets.keyman.languages`](#targetskeymanlanguages), [`targets.keyman.kmcVersion`](#targetskeymankmcversion), [`targets.keyman.route`](#targetskeymanroute), [`targets.keyman.onLoss`](#targetskeymanonloss)

### `targets.keyman.keyboardId`

The Keyman keyboard id: the base name of the keyboard source and of the compiled .kmx, the keyboard ID of the package; lower case letters, digits and _, not starting with a digit (rule keyboardId).

- **Type:** string
- **Rules:** matches `^[a-z_][a-z0-9_]*$`
- **Required:** no

### `targets.keyman.packageId`

The base name of the package source (.kps) and of the package (.kmp) (rule packageId).

- **Type:** string
- **Rules:** matches `^[a-z_][a-z0-9_]*$`
- **Required:** no

### `targets.keyman.name`

The name of the keyboard and of its package (rule name).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]+$`
- **Required:** no

### `targets.keyman.version`

The keyboard and package version, major.minor.patch: three integers without leading zeros, as kmc requires (rule version).

- **Type:** string
- **Rules:** matches `^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$`
- **Required:** no

### `targets.keyman.copyright`

The package copyright line (rule copyright).

- **Type:** string
- **Rules:** matches `^[^\x00-\x1f\x7f]+$`
- **Required:** no

### `targets.keyman.languages`

The BCP 47 tags the package lists for the keyboard, in order (rule languages).

- **Type:** array of string
- **Rules:** at least 1 item; each item matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no
- **Items:** string

### `targets.keyman.kmcVersion`

The version of Keyman's compiler kmc the build was tested with; a build with another kmc reports keyman.kmcVersionUntested (rule kmcVersion).

- **Type:** string
- **Rules:** matches `^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$`
- **Required:** no

### `targets.keyman.route`

The source kind the build writes for kmc: ldml (a CLDR keyboard, desktop Keyman only) or kmn (a Keyman keyboard source with its touch layout, every Keyman platform) (rule route, targets/keyman.md §9).

- **Type:** string, one of `"ldml"`, `"kmn"`
- **Required:** no

### `targets.keyman.onLoss`

Loss policy for this target.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
