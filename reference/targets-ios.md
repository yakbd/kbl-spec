# `targets.ios` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.8 targets.ios](../SPEC.md#168-targetsios)) is the normative text: where the two differ, the specification wins.

The iOS on-screen keyboard build options of a layout. The target's build rules: [targets/ios.md](../targets/ios.md).

## Example

*No example yet: `examples/reference/targets-ios.kbl.json`.*

## Contents

- [`targets.ios`](#targetsios)
  - [`targets.ios.language`](#targetsioslanguage)
  - [`targets.ios.returnKeyLabels`](#targetsiosreturnkeylabels)
  - [`targets.ios.popupColumns`](#targetsiospopupcolumns)
  - [`targets.ios.systemRow`](#targetsiossystemrow)
    - [`targets.ios.systemRow[]`](#targetsiossystemrow-each-item)
      - [`targets.ios.systemRow[].keyId`](#targetsiossystemrowkeyid)
  - [`targets.ios.onLoss`](#targetsiosonloss)

## Fields

### `targets.ios`

iOS keyboard build choices (SPEC §16.8, targets/ios.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.ios.language`](#targetsioslanguage), [`targets.ios.returnKeyLabels`](#targetsiosreturnkeylabels), [`targets.ios.popupColumns`](#targetsiospopupcolumns), [`targets.ios.systemRow`](#targetsiossystemrow), [`targets.ios.onLoss`](#targetsiosonloss)

### `targets.ios.language`

PrimaryLanguage of the keyboard extension, a BCP 47 tag (rule language).

- **Type:** string
- **Rules:** matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no

### `targets.ios.returnKeyLabels`

The Return key's label per action of the text field (rule returnKeyLabels).

- **Type:** map from string, one of `"default"`, `"go"`, `"google"`, `"join"`, `"next"`, `"route"`, `"search"`, `"send"`, `"yahoo"`, `"done"`, `"emergencyCall"`, `"continue"` to [`Text`](types.md#text-type)
- **Rules:** names: 12 values (listed below)
- **Required:** no
- **Values:** [`Text`](types.md#text-type)

### `targets.ios.popupColumns`

Long-press popup: choices per row (rule popupColumns).

- **Type:** integer
- **Rules:** from 1 to 16
- **Required:** no

### `targets.ios.systemRow`

The keys of the bottom row added to a touch set with systemRow, left to right (rule systemRow).

- **Type:** array of (string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` or object with `keyId`)
- **Rules:** at least 1 item
- **Required:** no
- **Members:** [`targets.ios.systemRow[]`](#targetsiossystemrow-each-item)

### `targets.ios.systemRow[]` (each item)

One key of the system row.

- **Type:** string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` or object with `keyId`
- **One of:**
  - string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` — A key the target makes: layer switch (123/ABC), next keyboard, space or enter.
  - object with `keyId` — A key of the file.
- **Members:** [`targets.ios.systemRow[].keyId`](#targetsiossystemrowkeyid)

### `targets.ios.systemRow[].keyId`

A key of `keys` (or an implied key).

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

### `targets.ios.onLoss`

Loss policy for this target.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
