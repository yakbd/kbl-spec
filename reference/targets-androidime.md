# `targets.androidime` reference

> Reference of the `.kbl.json` format, version 0.4, generated from the schema source (`src/schema.ts`) by `tools/gen-docs.ts`; every example on this page is checked against the schema. The specification ([SPEC §16.7 targets.androidime](../SPEC.md#167-targetsandroidime)) is the normative text: where the two differ, the specification wins.

The Android on-screen keyboard build options of a layout. The target's build rules: [targets/androidime.md](../targets/androidime.md).

## Example

*No example yet: `examples/reference/targets-androidime.kbl.json`.*

## Contents

- [`targets.androidime`](#targetsandroidime)
  - [`targets.androidime.packageName`](#targetsandroidimepackagename)
  - [`targets.androidime.language`](#targetsandroidimelanguage)
  - [`targets.androidime.physicalKeys`](#targetsandroidimephysicalkeys)
  - [`targets.androidime.returnKeyLabels`](#targetsandroidimereturnkeylabels)
  - [`targets.androidime.popupColumns`](#targetsandroidimepopupcolumns)
  - [`targets.androidime.systemRow`](#targetsandroidimesystemrow)
    - [`targets.androidime.systemRow[]`](#targetsandroidimesystemrow-each-item)
      - [`targets.androidime.systemRow[].keyId`](#targetsandroidimesystemrowkeyid)
  - [`targets.androidime.onLoss`](#targetsandroidimeonloss)

## Fields

### `targets.androidime`

Android on-screen keyboard build choices (SPEC §16.7, targets/androidime.md).

- **Type:** object
- **Required:** no
- **Members:** [`targets.androidime.packageName`](#targetsandroidimepackagename), [`targets.androidime.language`](#targetsandroidimelanguage), [`targets.androidime.physicalKeys`](#targetsandroidimephysicalkeys), [`targets.androidime.returnKeyLabels`](#targetsandroidimereturnkeylabels), [`targets.androidime.popupColumns`](#targetsandroidimepopupcolumns), [`targets.androidime.systemRow`](#targetsandroidimesystemrow), [`targets.androidime.onLoss`](#targetsandroidimeonloss)

### `targets.androidime.packageName`

The Kotlin package of the input method's sources (rule packageName).

- **Type:** string
- **Rules:** matches `^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$`; at most 255 characters
- **Required:** no

### `targets.androidime.language`

The language of the input method's one subtype, a BCP 47 tag (rule language).

- **Type:** string
- **Rules:** matches `^[A-Za-z]{2,8}(-[A-Za-z0-9]{1,8})*$`
- **Required:** no

### `targets.androidime.physicalKeys`

true: a physical keyboard typing while this input method is active types the hardware layers (rule physicalKeys).

- **Type:** boolean
- **Required:** no

### `targets.androidime.returnKeyLabels`

The Return key's label per action of the text field (rule returnKeyLabels).

- **Type:** map from string, one of `"default"`, `"go"`, `"search"`, `"send"`, `"next"`, `"done"`, `"previous"` to [`Text`](types.md#text-type)
- **Rules:** names: 7 values (listed below)
- **Required:** no
- **Values:** [`Text`](types.md#text-type)

### `targets.androidime.popupColumns`

Long-press popup: choices per row (rule popupColumns).

- **Type:** integer
- **Rules:** from 1 to 16
- **Required:** no

### `targets.androidime.systemRow`

The keys of the bottom row added to a touch set with systemRow, left to right (rule systemRow).

- **Type:** array of (string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` or object with `keyId`)
- **Rules:** at least 1 item
- **Required:** no
- **Members:** [`targets.androidime.systemRow[]`](#targetsandroidimesystemrow-each-item)

### `targets.androidime.systemRow[]` (each item)

One key of the system row.

- **Type:** string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` or object with `keyId`
- **One of:**
  - string, one of `"layerSwitch"`, `"nextKeyboard"`, `"space"`, `"enter"` — A key the target makes: layer switch (123/ABC), next keyboard, space or enter.
  - object with `keyId` — A key of the file.
- **Members:** [`targets.androidime.systemRow[].keyId`](#targetsandroidimesystemrowkeyid)

### `targets.androidime.systemRow[].keyId`

A key of `keys` (or an implied key).

- **Type:** [`Id`](types.md#id-type)
- **Required:** yes

### `targets.androidime.onLoss`

Loss policy for this target.

- **Type:** [`OnLoss`](on-loss.md#onloss-type)
- **Required:** no
